const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_ROLES = new Set(["student", "admin"]);

function validateCommonFields(body, { requireAll }) {
  const { name, email, department, age, password, role, imageUrl } = body || {};

  if (requireAll || name !== undefined) {
    if (typeof name !== "string" || !name.trim()) {
      return "Name is required";
    }
    body.name = name.trim();
  }

  if (requireAll || email !== undefined) {
    if (typeof email !== "string" || !EMAIL_REGEX.test(email.trim())) {
      return "Valid email is required";
    }
    body.email = email.trim().toLowerCase();
  }

  if (requireAll || department !== undefined) {
    if (typeof department !== "string" || !department.trim()) {
      return "Department is required";
    }
    body.department = department.trim();
  }

  if (requireAll || age !== undefined) {
    const numericAge = Number(age);
    if (
      age === undefined ||
      age === null ||
      age === "" ||
      !Number.isInteger(numericAge) ||
      numericAge < 18 ||
      numericAge > 50
    ) {
      return "Age must be a whole number between 18 and 50";
    }
    body.age = numericAge;
  }

  if (requireAll) {
    if (typeof password !== "string" || password.trim().length < 6) {
      return "Password must be at least 6 characters";
    }
  } else if (password !== undefined && password !== "") {
    if (typeof password !== "string" || password.trim().length < 6) {
      return "Password must be at least 6 characters";
    }
  }

  if (role !== undefined && !ALLOWED_ROLES.has(role)) {
    return "Invalid role";
  }

  if (imageUrl !== undefined && typeof imageUrl !== "string") {
    return "imageUrl must be a string";
  }

  return null;
}

export function validateCreateStudent(req, res, next) {
  req.body = req.body || {};
  const errorMessage = validateCommonFields(req.body, { requireAll: true });
  if (errorMessage) {
    return res.status(400).json({ message: errorMessage, success: false });
  }
  next();
}

export function validateUpdateStudent(req, res, next) {
  req.body = req.body || {};
  const errorMessage = validateCommonFields(req.body, { requireAll: false });
  if (errorMessage) {
    return res.status(400).json({ message: errorMessage, success: false });
  }
  next();
}

export default validateCreateStudent;
