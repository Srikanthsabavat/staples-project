# ele-app-rplus

## Description:
- Membership team owned Rplus application to support Dotcom and SBA customers memebership programs

## Local Development Set-up: Nextjs
(For more info, see https://confluence-ent.staples.com/display/GEA/Local+Development+Setup)

1. Clone nextjs-app-spa repo:

    `git clone ssh://git@bitbucket.staples.com:7999/euf/nextjs-app-spa.git nextjs-rplus`
2. Configure for rplus only. In the `config` directory, copy `default-dotcom.js` to new file `local-dotcom.js` and `default-sba.js` to new file `local-sba.js`. In both local files, comment-out all configurations in `domainServers` except for rplus.
3. Top-level install. In the nextjs-app-spa top directory, run `npm install` (you first may need to run `npm install -g lerna` if lerna not already installed).
4. Install the rplus repo:

    `npm run domain-servers:install`
5. Link the rplus codebase as a node module. By doing so, changes in `domain-servers/ele-app-rplus` will be picked up by the locally running app. 

    `sudo npm run domain-servers:link @euf/ele-app-rplus`

## Local Development Set-up: Config servers
(for more info, see https://confluence-ent.staples.com/pages/viewpage.action?pageId=98214747)

1. cd to `domain-servers/ele-app-rplus`.
2. run

    `npm run config-wars`
    
    This will create the node-local-config directory and clone the needed NPC repo's, including ele-app-rplus, then generate the azureqa.json file, needed to run local dev. Note: Do not commit this azureqa.json file.
3. Modify the `config/azureqa.json` file to run on the correct port by changing the "defaultHttpPort" property to 3008 if running dotcom, and 3012 for sba.

## Local Development: Running
In the nextjs root directory, run

`npm run dev`

## Change log
> v.1.0.0
>  - Nextjs-SPA DOTCOM migration changes

> v.2.0.0
>  - Nextjs-SPA SBA migration changes
