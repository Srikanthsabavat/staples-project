const monthNamesFull = ["January", "February", "March", "April", "May", "June",
	"July", "August", "September", "October", "November", "December"
];

export const changeDateToMDY = (date) => {
	let dummyDate = new Date(date);

	return [monthNamesFull[dummyDate.getMonth()] + ' ' + dummyDate.getDate() + ',' + ' ' + dummyDate.getFullYear()];
}

export const changeDateToDMY = (date) => {
	const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
		"Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
	];
	let rawDate = new Date(date);

	return [rawDate.getDate() + '-' + monthNames[rawDate.getMonth()] + '-' + rawDate.getFullYear()].toString();
}

//Date Format- mm/dd/yyyy
const dateFormatMMDDYYYY = (datePickerDate) => {
	return [((datePickerDate.getMonth() <= 8 ? ('0' + (datePickerDate.getMonth() + 1)) : (datePickerDate.getMonth() + 1))
		+ '/' + (datePickerDate.getDate() <= 9 ? ('0' + datePickerDate.getDate()) : (datePickerDate.getDate()))
		+ '/' + datePickerDate.getFullYear()).toString()];
}

export const datePickerFromDate = (fromDate) => {
	if (fromDate) {
		let localFromDate = new Date(fromDate);

		return dateFormatMMDDYYYY(localFromDate);
	}
}

export const datePickerTodate = (termEnddateDate) => {
	if (termEnddateDate) {
		let updatedtermEndateDate = new Date(termEnddateDate);
		if (new Date(termEnddateDate).setHours(0, 0, 0, 0) > new Date().setHours(0, 0, 0, 0)) {
			updatedtermEndateDate = new Date();
		}
		return dateFormatMMDDYYYY(updatedtermEndateDate);
	}
}

export const getTermEndDate = (date) => {
	if (date) {
		let termEndateDate = new Date(date);
		termEndateDate.setDate(termEndateDate.getDate() - 30);
		return [monthNamesFull[termEndateDate.getMonth()] + ' ' + termEndateDate.getDate() + ',' + ' ' + termEndateDate.getFullYear()];
	}
}

export const getMinDate = () => {
	let today = new Date();
	let curyear = today.getFullYear();
	let curyearMonth = today.getMonth() + 1;
	let curyearDay = today.getDate();
	let pastTwoYear = curyear - 2;
	if ((curyearMonth == 2) && (curyearDay == 29)) {
		curyearDay = 28;
	}
	let minDate = (curyearMonth + '/' + curyearDay + '/' + pastTwoYear).toString();
	return minDate;
}

export const getMaxDate = () => {
	let today = new Date();
	let curyear = today.getFullYear();
	let curyearMonth = today.getMonth() + 1;
	let curyearDay = today.getDate();

	let maxDate = (curyearMonth + '/' + curyearDay + '/' + curyear).toString();
	return maxDate;
}

export const dateDifference = (customDate, todayDate) => {
	const diffInMilliseconds = <any>new Date(customDate) - <any>new Date(todayDate)
	return diffInMilliseconds > 0;
}