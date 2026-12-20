# Colin Rolance D — Portfolio

[Live site](https://linlance07.github.io/Colin-Portfolio/) · [Resume (PDF)](./Colin-Rolance-D-Resume.pdf)

Static HTML, CSS and JavaScript. No build or API keys are required. To preview from the repository root:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://127.0.0.1:8000/). The site uses relative asset paths so it also works under the GitHub Pages project path. Publish the root of `main` in **Settings → Pages**.

## Updating the portfolio

- Edit [index.html](./index.html) for content, links and search metadata. Replace the [downloadable resume](./Colin-Rolance-D-Resume.pdf) when those details change.
- Colors and layout are in [style.css](./css/style.css). [main.js](./js/main.js) handles navigation, theme preference and the visitor count. The page remains readable without JavaScript.
- The [CR7 logo](./img/cr7.svg) adapts to the page theme. The [browser icon](./img/cr7-favicon.svg) uses simpler lettering for small sizes.
- Images and illustrations are in [img](./img/). DM Sans is served locally under the [SIL Open Font License](./css/OFL.txt).

## Visitor count

The footer shows an **estimated total of distinct browsers**, not page views or people currently online. Counting begins on the first visit after deployment. Previous traffic cannot be recovered.

GitHub Pages has no shared database, so the site uses the public [CountAPI](https://countapi.mileshilliard.com/) service. The first visit increments a shared counter. Only after a successful response does the browser save a `counted` marker in local storage. Later visits read the total without incrementing it. Browsers with storage disabled only read the count. An unavailable service shows an explicit message, not a made-up total.

- Live total: [read without incrementing](https://countapi.mileshilliard.com/api/v1/get/portfolio_396239061_visitors). The key is created on the first increment.
- Local and other noncanonical previews use `portfolio_396239061_preview` so testing does not inflate the live total. If moving the site, update the canonical URL and social metadata in [index.html](./index.html). Forks should choose their own keys in [main.js](./js/main.js).
- Requests send a public site key, not a visitor ID, cookies or referrer. As with any network request, the provider sees the visitor's IP address. Clearing browser storage, changing devices, blocking requests or modifying the public counter can affect accuracy. This is not an audited analytics service.

## License

[MIT](./LICENSE)
