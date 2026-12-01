
const fullName = document.getElementById("full-name");
const email = document.getElementById("email");
const orderNo = document.getElementById("order-no");
const productCode = document.getElementById("product-code");
const quantity = document.getElementById("quantity");
const complaintDescription = document.getElementById("complaint-description");
const solutionDescription = document.getElementById("solution-description");

const otherComplaint = document.getElementById("other-complaint");
const complaintsGroup = document.getElementById("complaints-group");

const otherSolution = document.getElementById("other-solution");
const solutionsGroup = document.getElementById("solutions-group");

const form = document.getElementById("form");

otherComplaint.addEventListener("change", () => {
    complaintDescription.required = otherComplaint.checked;
});

otherSolution.addEventListener("change", () => {
    solutionDescription.required = otherSolution.checked;
});

const validateForm = () => {
    return {
        "full-name": fullName.value.trim() !== "",

        "email": email.value.trim() !== "" && email.checkValidity(),

        "order-no": /^2024\d{6}$/.test(orderNo.value),

        "product-code": /^[a-zA-Z]{2}\d{2}-[a-zA-Z]\d{3}-[a-zA-Z]{2}\d$/.test(productCode.value),

        "quantity": quantity.checkValidity() && Number.isInteger(Number(quantity.value)),

        "complaints-group": complaintsGroup.querySelectorAll('input[type="checkbox"]:checked').length > 0,

        "complaint-description": !otherComplaint.checked || complaintDescription.value.length >= 20,

        "solutions-group": solutionsGroup.querySelector('input[type="radio"]:checked') !== null,

        "solution-description": !otherSolution.checked || solutionDescription.value.length >= 20
    };
};


const isValid = (obj) => {
    return Object.values(obj).every(value => value === true);
};



const setBorderColor = (element, valid) => {
    element.style.borderColor = valid ? "green" : "red";
};



form.addEventListener("change", (event) => {
    const target = event.target;
    const validation = validateForm();

    

    const fields = {
        "full-name": fullName,
        "email": email,
        "order-no": orderNo,
        "product-code": productCode,
        "quantity": quantity
    };

    const fieldKeys = {
        "full-name": "full-name",
        "email": "email",
        "order-no": "order-no",
        "product-code": "product-code",
        "quantity": "quantity"
    };

    if (fields[target.id]) {
        setBorderColor(fields[target.id], validation[fieldKeys[target.id]]);
    }


    if (complaintsGroup.contains(target)) {
        setBorderColor(complaintsGroup, validation["complaints-group"]);
    }

    if (solutionsGroup.contains(target)) {
        setBorderColor(solutionsGroup, validation["solutions-group"]);
    }


    if (target === complaintDescription || target === otherComplaint) {
        setBorderColor(complaintDescription, validation["complaint-description"]);
    }

    if (target === solutionDescription || target === otherSolution) {
        setBorderColor(solutionDescription, validation["solution-description"]);
    }
});


form.addEventListener("submit", (event) => {
    event.preventDefault();

    const validation = validateForm();

    if (isValid(validation)) {
        console.log("Form submitted successfully!");
    } else {


        setBorderColor(fullName, validation["full-name"]);
        setBorderColor(email, validation["email"]);
        setBorderColor(orderNo, validation["order-no"]);
        setBorderColor(productCode, validation["product-code"]);
        setBorderColor(quantity, validation["quantity"]);


        setBorderColor(complaintsGroup, validation["complaints-group"]);
        setBorderColor(solutionsGroup, validation["solutions-group"]);

        setBorderColor(complaintDescription, validation["complaint-description"]);
        setBorderColor(solutionDescription, validation["solution-description"]);
    }
});
