# CV and LinkedIn

Both are already in the UI. They stay hidden while the values in `src/constants/profile.ts` are `null`.

## CV

`public/cv/` is not in the repo yet. Create it, save the PDF as `public/cv/jack-rentschler-cv.pdf`, then set:

```ts
export const CV_URL: string | null = "/cv/jack-rentschler-cv.pdf";
```

That shows a download button in the hero. A 404 on click means the filename or folder doesn't match.

## LinkedIn

Set `LINKEDIN_URL` to the full profile URL. Add the same URL to `sameAs` in `index.html`.

The site says Budapest, and that I have a family reunification visa and will have work authorization soon. LinkedIn should say the same, including the location.
