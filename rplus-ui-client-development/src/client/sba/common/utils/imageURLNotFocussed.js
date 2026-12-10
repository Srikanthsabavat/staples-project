const imageUrlNotFocussed = [
	"horizontal-line.png",
	"white-spacer.jpg",
	"vertical-spacer-23x160px.jpg",
	"blank-920.jpg",
	"horizontal-line.jpg",
	"blank.png"
];

export const imageFocus = (imageUrl) => {
	return imageUrlNotFocussed.includes(imageUrl.substring(imageUrl.lastIndexOf('/') + 1)) ? "-1" : "0"
}
