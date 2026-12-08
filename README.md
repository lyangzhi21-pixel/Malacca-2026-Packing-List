# Family Packing List

A simple, mobile-friendly packing checklist for a 4-day, 3-night family trip.
No build step and no dependencies: plain HTML, CSS and JavaScript.

## Features
- Separate lists for the family and for each person (J, S, C, M, N, YZ)
- Tap to check off items; progress saves in your browser (localStorage)
- Edit mode: rename, add and remove items and sections
- Print-friendly black-and-white layout (family page, then J and C, S and M, N and YZ)

## Files
- `index.html` - page structure
- `style.css` - pastel green design and print styles
- `script.js` - lists, editing and saving
- `.nojekyll` - tells GitHub Pages to serve the files as they are

## Put it on GitHub Pages
1. Create a new repository on GitHub (for example `family-packing-list`).
2. Upload all the files in this folder to the repository root, including `.nojekyll`.
   (Use **Add file > Upload files**, or `git add . && git commit -m "Add site" && git push`.)
3. Go to **Settings > Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**,
   choose the `main` branch and the `/ (root)` folder, then **Save**.
5. After a minute or two your site is live at
   `https://<your-username>.github.io/<repository-name>/`.

## Notes
- Checkmarks and edits are saved per browser and per device. They do not sync between phones.
- To change the default items, edit the `KID`, `ADULT` and `FAMILY` lists at the top of `script.js`.
- If you change the storage format, bump the key `pack-v1` in `script.js` so old saved data does not conflict.
