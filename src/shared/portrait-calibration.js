const SOURCE_WIDTH = 2400;
const SOURCE_HEIGHT = 3000;
const CONTAINMENT_TOLERANCE = 2;

const REFERENCE_ALPHA_BOUNDS = Object.freeze({ left: 50, top: 209, right: 2334, bottom: 3000 });
export const KARAM_ALPHA_BOUNDS = Object.freeze({ left: 62, top: 514, right: 2350, bottom: 3000 });

const observers = new WeakMap();

function containedCanvas(rect) {
  const width = Math.min(rect.width, rect.height * (SOURCE_WIDTH / SOURCE_HEIGHT));
  const height = width * (SOURCE_HEIGHT / SOURCE_WIDTH);
  return {
    width,
    height,
    left: (rect.width - width) / 2,
    top: rect.height - height
  };
}

function alphaRect(mediaRect, bounds) {
  const canvas = containedCanvas(mediaRect);
  const scale = canvas.width / SOURCE_WIDTH;
  return {
    left: canvas.left + bounds.left * scale,
    top: canvas.top + bounds.top * scale,
    right: canvas.left + bounds.right * scale,
    bottom: canvas.top + bounds.bottom * scale,
    width: (bounds.right - bounds.left) * scale,
    height: (bounds.bottom - bounds.top) * scale
  };
}

function referenceHeight(stage) {
  return alphaRect(stage.closest("[data-portrait-media]").getBoundingClientRect(), REFERENCE_ALPHA_BOUNDS).height;
}

function validPositiveNumber(value) {
  return Number.isFinite(value) && value > 0;
}

export function clearKaramCalibration(stage) {
  if (!stage) return;
  stage.dataset.calibrated = "false";
  stage.style.removeProperty("--karam-subject-scale");
  stage.style.removeProperty("--karam-subject-x");
  stage.style.removeProperty("--karam-subject-y");
  stage.removeAttribute("data-applied-scale");
  stage.removeAttribute("data-applied-x");
  stage.removeAttribute("data-applied-y");
}

export function measurePortraitSubject(stage) {
  const media = stage?.closest("[data-portrait-media]");
  if (!media) return null;
  const mediaRect = media.getBoundingClientRect();
  const subject = alphaRect(mediaRect, KARAM_ALPHA_BOUNDS);
  return { mediaRect, subject };
}

function calibrateStage(stage) {
  clearKaramCalibration(stage);
  const measurement = measurePortraitSubject(stage);
  if (!measurement) return null;

  const { mediaRect, subject } = measurement;
  const targetHeight = referenceHeight(stage);
  const targetScale = targetHeight / subject.height;
  const safeHorizontalScale = (mediaRect.width - CONTAINMENT_TOLERANCE * 2) / subject.width;
  const safeVerticalScale = (mediaRect.height - CONTAINMENT_TOLERANCE) / subject.height;
  const scale = Math.max(1, Math.min(targetScale, safeHorizontalScale, safeVerticalScale));
  const subjectCenterOffset = (subject.left + subject.right) / 2 - mediaRect.width / 2;
  const offsetX = -subjectCenterOffset * scale;
  const offsetY = 0;

  if (![targetHeight, targetScale, safeHorizontalScale, safeVerticalScale, scale].every(validPositiveNumber) || !Number.isFinite(offsetX)) {
    throw new Error("Invalid Karam portrait calibration measurement.");
  }

  stage.style.setProperty("--karam-subject-scale", scale.toFixed(6));
  stage.style.setProperty("--karam-subject-x", `${offsetX.toFixed(3)}px`);
  stage.style.setProperty("--karam-subject-y", `${offsetY}px`);
  stage.dataset.appliedScale = scale.toFixed(6);
  stage.dataset.appliedX = offsetX.toFixed(3);
  stage.dataset.appliedY = String(offsetY);
  stage.dataset.calibrated = "true";
  return { scale, offsetX, offsetY, targetScale, safeHorizontalScale, safeVerticalScale };
}

export function calibrateKaramPortraits(root = document) {
  const stages = [...root.querySelectorAll("[data-karam-subject-stage]")];
  stages.forEach((stage) => {
    try {
      calibrateStage(stage);
      observers.get(stage)?.disconnect();
      if ("ResizeObserver" in window) {
        const observer = new ResizeObserver(() => {
          try {
            calibrateStage(stage);
          } catch {
            clearKaramCalibration(stage);
          }
        });
        observer.observe(stage.closest("[data-portrait-media]"));
        observers.set(stage, observer);
      }
    } catch {
      clearKaramCalibration(stage);
    }
  });
  return stages;
}
