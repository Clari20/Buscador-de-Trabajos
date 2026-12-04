# Frontend Mentor - Job listings with filtering solution

This is my solution to the [Job listings with filtering challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/job-listings-with-filtering-ivstIPCt). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover states for all interactive elements on the page
- Filter job listings based on the categories

When you click a tag (role, level, language or tool), it is added to the filter bar at the top. Only the jobs that match **all** the selected filters are shown. Each filter can be removed with its ✕ button, or all at once with **Clear**.

### Screenshot

![Job listings page on desktop](./screenshot.png)

### Links

- Solution URL: [github.com/Clari20/static-job-listings](https://github.com/Clari20/static-job-listings)
- Live Site URL: [clari20.github.io/static-job-listings](https://clari20.github.io/static-job-listings/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- Vanilla JavaScript
- HTML `data-` attributes for filtering (Option 1 of the challenge)
- [League Spartan](https://fonts.google.com/specimen/League+Spartan) from Google Fonts

### What I learned

**Filtering with `data-` attributes.** Each job card stores its categories directly in the HTML:

```html
<li class="job" data-role="frontend" data-level="junior"
    data-languages="html javascript" data-tools="sass">
```

In JavaScript, `element.dataset` reads those attributes. A job is shown only if it matches every active filter, which `Array.every()` expresses neatly:

```js
function jobHasTag(job, { category, value }) {
  const values = job.dataset[category].split(" ");
  return values.includes(value.toLowerCase());
}

const matches = activeFilters.every((filter) => jobHasTag(job, filter));
job.hidden = !matches;
```

**Responsive card layout.** On mobile the company logo sits half outside the card with `position: absolute` and a negative `top`. On desktop it goes back into the normal flow (`position: static`) and the card turns into a row with Flexbox.

**Accessibility details.** The tags are real `<button>` elements, so they work with the keyboard. Selected tags use `aria-pressed`, the remove buttons have an `aria-label` ("Remove CSS filter"), and a hidden live region tells screen reader users how many jobs were found.

**CSS specificity.** A reset rule like `ul[role="list"] { padding: 0 }` was overriding my component padding because an attribute selector weighs more than a single class. Wrapping it in `:where()` drops its specificity to zero and solved the problem:

```css
:where(ul[role="list"]) { list-style: none; padding: 0; }
```

### Continued development

- Load the jobs from `data.json` with `fetch()` and build the cards dynamically (Option 2), and maybe try it with a framework like React.
- Keep practicing JavaScript DOM manipulation and event delegation on my own.
- Keep learning about accessibility and testing with keyboard and screen readers.

### Useful resources

- [MDN - Using data attributes](https://developer.mozilla.org/en-US/docs/Learn/HTML/Howto/Use_data_attributes) - How `data-*` attributes and `dataset` work.
- [MDN - Array.prototype.every()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/every) - The method behind the "match all filters" logic.
- [MDN - :where()](https://developer.mozilla.org/en-US/docs/Web/CSS/:where) - Useful to write low-specificity reset rules.

### AI Collaboration

I built this project together with **Claude** (Anthropic's AI assistant).

- **How I used it:** Claude helped me write the HTML, CSS and JavaScript from the challenge designs, and I reviewed the result against the designs on desktop and mobile.
- **What worked well:** Going from the design images to a working, responsive page quickly, and getting explanations of concepts like `data-` attributes, `dataset` and CSS specificity.
- **What I want to improve:** Writing more of the code on my own first and using AI mainly for reviewing and debugging, so I strengthen my own skills.

## Author

**Clara Mitre** - Graduate of the *Tecnicatura Universitaria en Programación* (University Technical Degree in Programming) at **UTN FRM** (Universidad Tecnológica Nacional, Facultad Regional Mendoza), Argentina.

- GitHub - [@Clari20](https://github.com/Clari20)
