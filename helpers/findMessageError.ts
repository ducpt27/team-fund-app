import _ from "lodash";

/**
 * Extracts the error code from an error message string.
 * @param {string} errorMessage - The error message containing the error code.
 * @return {string} - The extracted error code, or an empty string if no code is found.
 */
function extractErrorCode(errorMessage: string): string {
  if (!_.isString(errorMessage)) {
    return "";
  }
  try {
    const regex = /\([A-Z]{2,}\d{4,}\)/; // Regular expression to find error code in the format "(XX0000...)" where XX can be any letters
    const match = errorMessage.match(regex); // Find the error code in the error message
    return match ? match[0].replace(/[()]/g, "") : ""; // Return the error code without parentheses, or an empty string if no code is found
  } catch (e) {
    return "";
  }
}

function removeCode(errorMessage: string): string {
  if (!_.isString(errorMessage)) {
    return "";
  }
  try {
    return errorMessage.replace(/\([A-Z]{2,}\d{4,}\)/, "").trim();
  } catch (e) {
    return "";
  }
}

/**
 * Extracts the error message from an error message string.
 * @param {string} errorMessage - The error message containing the error text.
 * @return {string} - The extracted error message.
 */
function extractErrorMessage(errorMessage: string): string {
  if (!_.isString(errorMessage)) {
    return "";
  }
  try {
    const regex = /\([A-Z]{2,}\d{4,}\)\s*/; // Regular expression to find the error code in the format "(XX0000...)" and an optional space
    return errorMessage.replace(regex, "").trim(); // Remove the error code and optional space, then trim whitespace
  } catch (e) {
    return "";
  }
}

const findMessageError = (errorResponse: any) => {
  let messages = [];

  // Check if the errorResponse contains errors field
  if (errorResponse && errorResponse.errors) {
    const { errors } = errorResponse;

    // Iterate through each field and its errors
    Object.keys(errors).forEach((field) => {
      const fieldErrors = errors[field];
      fieldErrors.forEach((errorMessage: string) => {
        messages.push(extractErrorMessage(errorMessage));
      });
    });
  } else if (errorResponse && errorResponse.title) {
    // If errors field is not available, just push the title
    messages.push(errorResponse.title);
  }

  return messages?.[0];
};

export { extractErrorCode, extractErrorMessage, findMessageError, removeCode };

