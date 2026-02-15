# Dawn

A highly functional [Ghost](https://github.com/TryGhost/Ghost) theme that adapts to the reader's preferences. Let them read, search, subscribe, navigate, and more with ease.

**Demo: https://dawn.ghost.io**

## Features

- Responsive design that works on all devices
- Dark/Light/Auto color scheme support
- Customizable fonts (Modern sans-serif or Elegant serif)
- Featured posts carousel
- Related posts functionality
- Custom image sizes for optimal performance
- Membership and subscription support (can be enabled)

## Requirements

- [Ghost](https://ghost.org) 5.0.0 or higher
- [Node.js](https://nodejs.org/) 16.x or higher (for development)
- [Yarn](https://yarnpkg.com/) or [npm](https://www.npmjs.com/) (for development)

## Installation

### For Production Use

1. [Download this theme](https://github.com/TryGhost/Dawn/archive/main.zip)
2. Log into your Ghost admin panel
3. Go to **Settings** > **Design** > **Change theme**
4. Click **Upload theme** and select the zip file
5. Activate the theme

### For Development

1. Clone the repository:
   ```bash
   git clone https://github.com/TryGhost/Dawn.git
   cd Dawn
   ```

2. Install dependencies:
   ```bash
   yarn install
   # or
   npm install
   ```

3. Start development mode:
   ```bash
   yarn dev
   # or
   npm run dev
   ```

4. Edit files in `/assets/css/` - they will be automatically compiled to `/assets/built/`

## Build Commands

| Command | Description |
|---------|-------------|
| `yarn dev` | Build and watch for changes during development |
| `yarn build` | Build production assets (CSS & JS) |
| `yarn zip` | Create a distributable zip file in `dist/` |
| `yarn test` | Validate theme with gscan |

## Customization

### Theme Settings

The following options are available in Ghost Admin under **Settings** > **Design**:

#### Typography
- **Title Font**: Choose between Modern sans-serif or Elegant serif
- **Body Font**: Choose between Modern sans-serif or Elegant serif

#### Colors
- **Color Scheme**: Auto (follows system), Light, or Dark

#### Homepage
- **Show Featured Posts**: Toggle featured posts section
- **Featured Title**: Customize the featured posts heading

#### Posts
- **Show Author**: Display author information on posts
- **Show Related Posts**: Display related posts at the end of articles

### White Logo for Dark Mode

Upload a white version of your logo that will be displayed when dark mode is active.

## File Structure

```
dawn/
├── assets/
│   ├── built/          # Compiled CSS and JS (generated)
│   ├── css/            # Source CSS files
│   │   ├── screen.css  # Main entry point
│   │   ├── general/    # Base styles
│   │   ├── blog/       # Blog-specific styles
│   │   ├── site/       # Site layout styles
│   │   └── misc/       # Utilities and animations
│   └── js/
│       └── main.js     # Main JavaScript
├── partials/           # Handlebars partials
├── *.hbs               # Template files
├── gulpfile.js         # Build configuration
└── package.json        # Dependencies and scripts
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

This repo is synced automatically with [TryGhost/Themes](https://github.com/TryGhost/Themes) monorepo. If you're looking to contribute or raise an issue, head over to the main repository [TryGhost/Themes](https://github.com/TryGhost/Themes) where our official themes are developed.

## Security

If you discover a security vulnerability, please email security@ghost.org.

## Copyright & License

Copyright (c) 2013-2024 Ghost Foundation - Released under the [MIT license](LICENSE).
