const LABEL_CONGRATS = {
    description: "Congrats on greater savings!",
    columHeader: `Your Staples \xAE Plus Custom Picks`,
};

const LABEL_NEW = {
    title: `Welcome to Staples \xAE Plus`,
    columHeader: 'Select Your Custom Picks',
    list: [
        { header: "Review suggested Picks", description: "Check out the products we've suggested for you." },
        { header: "Select your Custom Picks", description: "Continue with our suggestions or click Remove and select your own" },
        { header: "Submit your Custom Picks", description: "Click Submit and enjoy greater savings!" }
    ]
};

const LABEL_UPDATE = {
    title: `Welcome to Staples \xAE Plus`,
    columHeader: 'Update your Custom Pick',
    list: [
    { header: "Review your custom Picks", description: "Any Custom Pick that has option of \"Change\" can be changed with another Custom Pick." },
    { header: "Select new Custom Picks", description: "Click \"Change\" and select your new pick." },
    { header: "Submit your Change", description: "Enjoy your new savings!" }
    ]
};

const STEPS = [1,2,3];

export {
    LABEL_CONGRATS,
    LABEL_NEW,
    LABEL_UPDATE,
    STEPS
};