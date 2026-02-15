const {series, parallel, watch, src, dest} = require('gulp');
const pump = require('pump');

// gulp plugins and utils
const livereload = require('gulp-livereload');
const postcss = require('gulp-postcss');
const concat = require('gulp-concat');
const uglify = require('gulp-uglify');
const beeper = require('beeper');
const zip = require('gulp-zip');

// postcss plugins
const easyimport = require('postcss-easy-import');
const autoprefixer = require('autoprefixer');
const cssnano = require('cssnano');

/**
 * Error handler for gulp tasks
 * @param {Function} done - Callback function to signal task completion
 * @returns {Function} Error handler function
 */
function handleError(done) {
    return function (err) {
        if (err) {
            beeper();
            console.error('[Gulp Error]', err.message || err);
        }
        done(err || null);
    };
}

function serve(done) {
    livereload.listen();
    done();
}

function hbs(done) {
    pump([
        src(['*.hbs', 'partials/**/*.hbs']),
        livereload()
    ], handleError(done));
}

function css(done) {
    const processors = [
        easyimport({prefix: '_'}),
        autoprefixer(),
        cssnano()
    ];

    pump([
        src('assets/css/screen.css', {sourcemaps: true}),
        postcss(processors),
        dest('assets/built/', {sourcemaps: '.'}),
        livereload()
    ], handleError(done));
}

function js(done) {
    const sourceFiles = [
        'node_modules/@tryghost/shared-theme-assets/assets/js/lib/**/*.js',
        'node_modules/@tryghost/shared-theme-assets/assets/js/main.js',
        'assets/js/lib/*.js',
        'assets/js/main.js'
    ];

    pump([
        src(sourceFiles, {sourcemaps: true}),
        concat('main.min.js'),
        uglify(),
        dest('assets/built/', {sourcemaps: '.'}),
        livereload()
    ], handleError(done));
}

function zipper(done) {
    const pkg = require('./package.json');
    const filename = pkg.name + '.zip';
    const targetDate = new Date().toISOString().split('T')[0];

    const filesToZip = [
        '**',
        '!node_modules',
        '!node_modules/**',
        '!dist',
        '!dist/**',
        '!yarn-error.log',
        '!yarn.lock',
        '!package-lock.json',
        '!*.map'
    ];

    pump([
        src(filesToZip),
        zip(filename),
        dest('dist/')
    ], handleError(done));
}

const hbsWatcher = () => watch(['*.hbs', 'partials/**/*.hbs'], hbs);
const cssWatcher = () => watch('assets/css/**/*.css', css);
const jsWatcher = () => watch('assets/js/**/*.js', js);
const watcher = parallel(hbsWatcher, cssWatcher, jsWatcher);
const build = series(css, js);

exports.build = build;
exports.zip = series(build, zipper);
exports.default = series(build, serve, watcher);
