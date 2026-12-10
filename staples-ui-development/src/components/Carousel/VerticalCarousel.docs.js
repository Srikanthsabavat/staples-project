export const VerticalCarouselDocs = `The vertical carousel can be used to show a vertical column of thumbnails that are used to select an image. The consumer controls the large image and must send the data for thumbnail images and the callbacks for thumbnail selection.

## VerticalCarousel Example -

\`\`\`
thumbnails= [
  {
    src: 'https://www.staples-3p.com/s7/is/image/Staples/sp71196473_sc7?wid=70&hei=70',
    title: 'title 4',
    alt: 'alt 4',
    ariaLabel: 'View product image',
  },
]

args = {
    selectThumbCallback: null,
    isSupress: false,
  }

<VerticalCarousel
selectedThumb={7}
thumbnails={thumbnails}
thumb3d
videoThumbCount={3}
{...args}
/>

\`\`\`
`
