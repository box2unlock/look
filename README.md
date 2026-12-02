# Look

Minimalistic CSS framework

A plain and simple Sass-based CSS framework that includes a basic set of UI
components. Built for [Box2Unlock](https://box2unlock.com/) but released as a
standalone package that might be useful as a starting point for other projects.
If you're overwhelmed by big CSS frameworks like Tailwind or Bootstrap, you may
have a Look 🙂

## Demo

[https://box2unlock.github.io/look/](https://box2unlock.github.io/look/)

## Highlights

- follows vertical rhythm
- uses `rem` sizing
- defaults to the [Instrument Sans](https://fonts.google.com/specimen/Instrument+Sans) typeface with a system-font
  fallback
- available in two color themes: `light` and `dark`
- follows [rscss](https://ricostacruz.com/rscss/) methodology
- bundles [modern-normalize](https://github.com/sindresorhus/modern-normalize)
- works with [Font Awesome](https://fontawesome.com/) or any other icon set

## Install

```sh
npm install @box2unlock/look
```

## Usage

### Compiled CSS (no Sass required)

```html
<link rel="stylesheet" href="node_modules/@box2unlock/look/dist/look.min.css" />
```

### Sass

```scss
@use "@box2unlock/look/scss/look";
```

This needs `node_modules` among the Sass load paths, for example
`sass --load-path=node_modules`.

## Customizing

Override any framework variable as you import it by passing values through
`with`:

```scss
@use "@box2unlock/look/scss/look" with (
    $look-color-body: rebeccapurple
);
```

Any variable declared `!default` in `scss/_variables.scss` can be overridden
this way.

## Dark color theme

Look ships `light` and `dark` color themes built on CSS custom properties, so no
extra stylesheet or JavaScript is required.

Switch the whole page to dark by adding the `dark` class to the `<html>` element
(or any wrapping element):

```html
<html class="dark"></html>
```

Use the `light` class to get a light block inside a dark page. The class names
can be changed with `$look-theme-light-class` and `$look-theme-dark-class`.

## Typography

Look sets its default typeface to
[Instrument Sans](https://fonts.google.com/specimen/Instrument+Sans) - a modern,
highly legible sans-serif - and falls back to the platform's native UI font
(`system-ui`) so text still looks current before the web font loads, or if it
isn't loaded at all.

To keep the package lightweight the font files are **not** bundled, so load
Instrument Sans in your app under the font-family name `Instrument Sans` to get
the intended look, for example:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
    rel="stylesheet"
    href="https://fonts.googleapis.com/css2?family=Instrument+Sans:ital,wght@0,400..700;1,400..700&display=swap"
/>
```

## Icons

Components that show icons - buttons, nav items and the cube - are tuned for
[Font Awesome Free](https://fontawesome.com/) 6 and 7. Like the font, it is
**not** bundled, so you can pick the version and the way of loading it that
suits your app.

Load it from a CDN:

```html
<link
    rel="stylesheet"
    href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.3.1/css/all.min.css"
    integrity="sha512-QeR2VH+lsBE5LSAe1Q5EnTBbe7XTBubt8dG93Y7gidSgdMCr8nVqKcfKAMyN96SV8KDbZVTDXChatu5G2KQGzg=="
    crossorigin="anonymous"
    referrerpolicy="no-referrer"
/>
```

or install it from npm and include `css/all.min.css` in your build:

```sh
npm install @fortawesome/fontawesome-free
```

Then use icons as usual:

```html
<button type="button" class="look-button"><i class="fa-solid fa-check" aria-hidden="true"></i>Save</button>
```

### Using a different icon set

Look finds icons by the selector in `$look-icon-classes`. To use another icon
set, override it with your icon classes, for example Bootstrap Icons:

```scss
@use "@box2unlock/look/scss/look" with (
    $look-icon-classes: ".bi"
);
```

## Resources

- [Box2Unlock](https://box2unlock.com/)
- [rscss](https://ricostacruz.com/rscss/)
- [Instrument Sans](https://fonts.google.com/specimen/Instrument+Sans)
- [Font Awesome](https://fontawesome.com/)
- [modern-normalize](https://github.com/sindresorhus/modern-normalize)
- [Sass](https://sass-lang.com/)

## License

Released under the [MIT License](https://opensource.org/license/mit).
