# version 1
## work it suppose to done
1. You paste the HR email address.
2. The page fills in a ready-made draft (your template).
3. You edit anything you want.
4. You tap Open in mail app, attach your resume and press Send.

## main things i need to edit 
### if i change CV
1. in code.gs file 
`const CV_FILE_ID = "CV-URL-ID section";` 
if the url is = https://drive.google.com/file/d/1qMxU1dos4B_jJOMNaaTtdnHC4Uy78dtl/view?usp=drive_link, we only need = 1qMxU1dos4B_jJOMNaaTtdnHC4Uy78dtl
2. **Deploy** the code as a **new deploy** and copy the site url.
3. paste the URL into this line
   `const WEB_APP_URL = "code.gs-file-url";` change the existing url.

### if i want to add a template
1. add a option in HTML template button sention
2. Inside `const templates =` we need to draft the new template 