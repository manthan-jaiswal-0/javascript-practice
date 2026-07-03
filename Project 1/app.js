var app = angular.module("dynamicFormApp", []);

app.controller("FormController", function ($scope) {
  // Form Configuration

  $scope.formConfig = [
    {
      label: "Full Name",
      type: "text",
      model: "fullName",

      validation: {
        required: true,
        pattern: /^[a-zA-Z ]+$/,
      },

      errorMessages: {
        required: "Full Name is required",
        pattern: "Only alphabets and spaces are allowed.",
      },
    },

    {
      label: "Email Address",
      type: "text",
      model: "email",

      validation: {
        required: true,
        email: true,
      },

      errorMessages: {
        required: "Email is required",
        email: "Enter a valid email address.",
      },
    },

    {
      label: "Gender",
      type: "select",
      model: "gender",

      options: ["Male", "Female", "Other"],

      validation: {
        required: true,
      },

      errorMessages: {
        required: "Please select your gender.",
      },
    },

    {
      label: "I accept the Terms & Conditions",
      type: "checkbox",
      model: "acceptTerms",

      validation: {
        required: true,
      },

      errorMessages: {
        required: "You must accept the Terms & Conditions.",
      },
    },
  ];

  // Form Data

  $scope.formData = {};

  // Checkbox Validation

  $scope.isRequiredCheckboxInvalid = function (field) {
    return (
      field.type === "checkbox" &&
      field.validation.required &&
      !$scope.formData[field.model]
    );
  };

  // Submit

  $scope.submitForm = function () {
    if ($scope.dynamicForm.$valid) {
      alert(
        "Form Submitted Successfully!\n\n" +
          JSON.stringify($scope.formData, null, 2),
      );
    } else {
      alert("Please correct the highlighted errors.");
    }
  };
});
