# Website

This website is built using [Docusaurus](https://docusaurus.io/), a modern static website generator.

## Installation

```bash
yarn
```

## Local Development

```bash
yarn start
```

This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

**Running Docusaurus Locally**

To run the Docusaurus documentation locally, follow these steps:

1.  Navigate to the `PalsDocs` directory:
    ```bash
    cd PalsDocs
    ```
2.  Install the project dependencies:
    ```bash
    npm install
    ```
3.  Start the Docusaurus development server:
    ```bash
    npm start --port 3001
    ```
    This command will build the documentation and start a local web server, accessible at `http://localhost:3001`.

## Build

```bash
yarn build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

## Deployment

Using SSH:

```bash
USE_SSH=true yarn deploy
```

Not using SSH:

```bash
GIT_USER=<Your GitHub username> yarn deploy
```

If you are using GitHub pages for hosting, this command is a convenient way to build the website and push to the `gh-pages` branch.
