// turns an axios error into a message for the user
// every http status gets its own message
function getErrorMessage(error) {
  // no response = the server did not answer (e.g. backend is not running)
  if (error.response === undefined) {
    return "The server is not reachable. Please try again later.";
  }

  // http status code of the answer, e.g. 400 or 500
  const status = error.response.status;

  if (status === 400) {
    return "Some of your data is not valid. Please check your input.";
  } else if (status === 401) {
    return "Check your email and password and log in again.";
  } else if (status === 403) {
    return "You are not allowed to do this.";
  } else if (status === 404) {
    return "The requested data was not found.";
  } else if (status === 409) {
    return "This email address is already in use.";
  } else if (status >= 500) {
    return "There is a problem with the server. Please try again later.";
  } else {
    return "Something went wrong. Please try again.";
  }
}

export default getErrorMessage;
