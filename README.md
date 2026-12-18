# Case Study No. 16 - SUNSETPOINT - READABLE HERO BANNER FOR A TOURISM BOARD WEBSITE

## Screenshot
![Normal State](screenshots/normal-state.png)
![Hover State](screenshots/hover-state.png)
![Focus State](screenshots/focus-state.png)
![Contrast Check](screenshots/contrast-check.png)

## Tech Info
HTML5, CSS3 (gradients, backgrounds, borders, border-radius, interactive states), Vanilla JavaScript (DOM manipulation, accessible modal, live Task 4 comparison toggle), WCAG contrast checker.

## Outcome
Readable, responsive, and interactive hero banner meeting WCAG AA (>= 4.5:1) contrast guidelines across all screen sizes without editing the original photograph.

## Tasks
- **Task 1:** Styled hero banner and CTA button purely in CSS (`style.css`), with JavaScript (`script.js`) powering the trip planner modal and keyboard accessibility.
- **Task 2 (Responsive `background-position`):**
  - `360px` (`center 56%`): Crops left/right edges heavily while keeping the sun and horizon behind the text.
  - `768px` (`center 58%`): Balanced framing with moderate side cropping.
  - `1440px` (`center 60%`): Full landscape width visible with minimal vertical cropping.
- **Task 3 (Contrast):** White text (`#FFFFFF`) over the brightest region achieves **>7:1** contrast after applying the CSS `linear-gradient` overlay (exceeding the 4.5:1 requirement).
- **Task 4 (`text-shadow` vs. Gradient Overlay):** `text-shadow` often fails strict 4.5:1 contrast on bright highlights, whereas a gradient overlay uniformly darkens the background for guaranteed readability (demonstrable live via the bottom-right toggle button).

## Analytical Questions
1. **Why set `background-color`?** Acts as a fallback so white text stays readable if the image fails to load or loads slowly.
2. **`cover` vs. `contain`:** `cover` fills the whole container and crops excess edges; `contain` shows the entire image without cropping but may leave empty gaps.
3. **Why is `outline: none` without a replacement an accessibility issue?** Keyboard users (`Tab`) lose visual tracking of the active element, violating WCAG 2.1 focus visibility guidelines.