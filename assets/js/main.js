/**
 * Dawn Theme Main JavaScript
 * Handles navigation menu, featured posts carousel, and pagination
 */
$(function () {
  'use strict';
  subMenu();
  featured();
  pagination(false);
});

/**
 * Creates a submenu for navigation items beyond the 5th item
 * Groups excess items into a dropdown menu with toggle functionality
 */
function subMenu() {
  'use strict';

  var nav = document.querySelector('.gh-head-menu .nav');
  if (!nav) {
    return;
  }

  var items = nav.querySelectorAll('li');
  var MAX_VISIBLE_ITEMS = 5;

  /**
   * Get all sibling elements matching a filter
   * @param {HTMLElement} el - Starting element
   * @param {Function} filter - Filter function to match elements
   * @returns {Array} Array of matching sibling elements
   */
  function getSiblings(el, filter) {
    var siblings = [];
    var sibling = el.nextSibling;
    while (sibling) {
      if (!filter || filter(sibling)) {
        siblings.push(sibling);
      }
      sibling = sibling.nextSibling;
    }
    return siblings;
  }

  /**
   * Filter function to match only list items
   * @param {HTMLElement} el - Element to test
   * @returns {boolean} True if element is a list item
   */
  function filterListItems(el) {
    return el.nodeName.toLowerCase() === 'li';
  }

  if (items.length > MAX_VISIBLE_ITEMS) {
    var separator = items[MAX_VISIBLE_ITEMS - 1];

    var toggle = document.createElement('button');
    toggle.setAttribute('class', 'button-icon menu-item-button menu-item-more');
    toggle.setAttribute('aria-label', 'More');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.innerHTML = '<svg class="icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path d="M21.333 16c0-1.473 1.194-2.667 2.667-2.667v0c1.473 0 2.667 1.194 2.667 2.667v0c0 1.473-1.194 2.667-2.667 2.667v0c-1.473 0-2.667-1.194-2.667-2.667v0zM13.333 16c0-1.473 1.194-2.667 2.667-2.667v0c1.473 0 2.667 1.194 2.667 2.667v0c0 1.473-1.194 2.667-2.667 2.667v0c-1.473 0-2.667-1.194-2.667-2.667v0zM5.333 16c0-1.473 1.194-2.667 2.667-2.667v0c1.473 0 2.667 1.194 2.667 2.667v0c0 1.473-1.194 2.667-2.667 2.667v0c-1.473 0-2.667-1.194-2.667-2.667v0z"></path></svg>';

    var wrapper = document.createElement('div');
    wrapper.setAttribute('class', 'sub-menu');
    wrapper.setAttribute('role', 'menu');

    var children = getSiblings(separator, filterListItems);

    children.forEach(function (child) {
      child.setAttribute('role', 'menuitem');
      wrapper.appendChild(child);
    });

    toggle.appendChild(wrapper);
    separator.parentNode.appendChild(toggle);

    toggle.addEventListener('click', function () {
      var isHidden = window.getComputedStyle(wrapper).display === 'none';
      if (isHidden) {
        wrapper.style.display = 'block';
        wrapper.classList.add('animate__animated', 'animate__bounceIn');
        toggle.setAttribute('aria-expanded', 'true');
      } else {
        wrapper.classList.add('animate__animated', 'animate__zoomOut');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });

    wrapper.addEventListener('animationend', function (e) {
      wrapper.classList.remove('animate__animated', 'animate__bounceIn', 'animate__zoomOut');
      if (e.animationName === 'zoomOut') {
        wrapper.style.display = 'none';
      }
    });
  }
}

/**
 * Initialize the featured posts carousel using Owl Carousel
 * Responsive breakpoints: 1 item on mobile, 2 on tablet, 3 on desktop
 */
function featured() {
  'use strict';
  var $featuredFeed = $('.featured-feed');

  if ($featuredFeed.length === 0) {
    return;
  }

  $featuredFeed.owlCarousel({
    dots: false,
    margin: 30,
    nav: true,
    navText: [
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="currentColor" class="icon"><path d="M20.547 22.107L14.44 16l6.107-6.12L18.667 8l-8 8 8 8 1.88-1.893z"></path></svg>',
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="currentColor" class="icon"><path d="M11.453 22.107L17.56 16l-6.107-6.12L13.333 8l8 8-8 8-1.88-1.893z"></path></svg>'
    ],
    responsive: {
      0: {
        items: 1
      },
      768: {
        items: 2
      },
      992: {
        items: 3
      }
    }
  });
}
