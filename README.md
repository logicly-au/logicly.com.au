# logicly.com.au Site

[Nuxt 4](https://nuxt.com/)-based static site, wrapped in
[Docker](https://www.docker.com/) containers. Markdown pages are managed with
[Nuxt Content](https://content.nuxt.com/).

All scripts below are to be run from the top-level (checkout) directory.


## Developer Workflow

Node.js 22.22.3 or newer is required. Commit `package-lock.json` whenever
dependencies change; CI installs the exact locked dependency tree with `npm ci`.


## Author Workflow

Assuming authors are aware of the standard source control practice of creating
a separate branch to commit changes to, and a subsequent Pull Request to review.

The following steps assume you are in the correct branch.

* Jump to the **Setup** section next.
* Start development server, section **Development Server**.
* Make required changes to documentation, these should be reflected on
  refreshing the page hosted by the development server.
* Make sure the changes will work on the production optimised site, section
  **Production Build and Preview**.


## Setup

Run the following to install dependencies locally:

```bash
docker compose --profile cli run --rm npm ci
```

This installs the exact dependency versions recorded in `package-lock.json`.

Here is an example to run an `audit` on our packages.

```bash
docker compose --profile cli run --rm npm audit
```

## Development

Start the development server, with hot-reloading enabled on `http://localhost:3000`
in the background:


```bash
docker compose up -d
```

To stop the server:

```bash
docker compose down
```

Other useful Docker commands shown below.

Check the status of the docker container(s), e.g. if after some time (up to a minute
or so), the site is not up:

```bash
docker compose ps
```

Watch the server logs for errors/warnings/info:

```bash
docker compose logs -f
```

## Test generation

This will generate a local static version of the site in `.output/public`.

It is most useful for testing that the deployment will work as this command
is the same as that run by github.com's actions.

```bash
docker compose --profile cli run --rm npm run generate
```

## Deploy

When your changes are merged to `main` on github.com the site will
be updated automatically.
