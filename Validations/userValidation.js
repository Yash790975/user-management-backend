const Joi = require('joi');

// User validation schema
const userSchema = Joi.object({
  name: Joi.string()
    .min(2)
    .max(50)
    .trim()
    .required()
    .messages({
      'string.base': 'Name must be a string',
      'string.empty': 'Name is required',
      'string.min': 'Name must be at least 2 characters long',
      'string.max': 'Name cannot exceed 50 characters',
      'any.required': 'Name is required'
    }),

  email: Joi.string()
    .email()
    .trim()
    .lowercase()
    .required()
    .messages({
      'string.base': 'Email must be a string',
      'string.empty': 'Email is required',
      'string.email': 'Please provide a valid email address',
      'any.required': 'Email is required'
    }),

  age: Joi.number()
    .integer()
    .min(1)
    .max(120)
    .required()
    .messages({
      'number.base': 'Age must be a number',
      'number.integer': 'Age must be an integer',
      'number.min': 'Age must be at least 1',
      'number.max': 'Age cannot exceed 120',
      'any.required': 'Age is required'
    }),

  phone: Joi.number()
    .integer()
    // .pattern(/^[0-9]{10}$/)
    .required()
    .messages({
      'string.base': 'Phone must be a number',
      'string.empty': 'Phone number is required',
      'string.pattern.base': 'Please provide a valid 10-digit phone number',
      'any.required': 'Phone number is required'
    }),

  address: Joi.string()
    .max(200)
    .trim()
    .allow('', null)
    .optional()
    .messages({
      'string.max': 'Address cannot exceed 200 characters'
    }),

  isActive: Joi.boolean()
    .optional()
});

// Update validation schema (allows partial updates)
const userUpdateSchema = Joi.object({
  name: Joi.string()
    .min(2)
    .max(50)
    .trim()
    .optional()
    .messages({
      'string.min': 'Name must be at least 2 characters long',
      'string.max': 'Name cannot exceed 50 characters'
    }),

  email: Joi.string()
    .email()
    .trim()
    .lowercase()
    .optional()
    .messages({
      'string.email': 'Please provide a valid email address'
    }),

  age: Joi.number()
    .integer()
    .min(1)
    .max(120)
    .optional()
    .messages({
      'number.integer': 'Age must be an integer',
      'number.min': 'Age must be at least 1',
      'number.max': 'Age cannot exceed 120'
    }),

  phone: Joi.number()
    .integer()
    // .pattern(/^[0-9]{10}$/)
    .optional()
    .messages({
      'string.pattern.base': 'Please provide a valid 10-digit phone number'
    }),

  address: Joi.string()
    .max(200)
    .trim()
    .allow('', null)
    .optional()
    .messages({
      'string.max': 'Address cannot exceed 200 characters'
    }),

  isActive: Joi.boolean()
    .optional()
}).min(1); // At least one field must be present for update

// MongoDB ObjectId validation schema
const objectIdSchema = Joi.string()
  .pattern(/^[0-9a-fA-F]{24}$/)
  .required()
  .messages({
    'string.pattern.base': 'Invalid user ID format',
    'any.required': 'User ID is required'
  });

// Middleware to validate user creation/update
const validateUser = (req, res, next) => {
  const { error } = userSchema.validate(req.body, {
    abortEarly: false, // Return all errors, not just the first one
    stripUnknown: true // Remove unknown fields
  });

  if (error) {
    const errors = error.details.map(detail => detail.message);
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors
    });
  }

  next();
};
    
// Middleware to validate user update
const validateUserUpdate = (req, res, next) => {
  const { error } = userUpdateSchema.validate(req.body, {
    abortEarly: false,
    stripUnknown: true
  });

  if (error) {
    const errors = error.details.map(detail => detail.message);
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors
    });
  }

  next();
};

// Middleware to validate MongoDB ObjectId
const validateUserId = (req, res, next) => {
  const { error } = objectIdSchema.validate(req.params.id);

  if (error) {
    return res.status(400).json({
      success: false,
      message: 'Invalid user ID format'
    });
  }

  next();
};

module.exports = {
  validateUser,
  validateUserUpdate,
  validateUserId,
  userSchema,
  userUpdateSchema
};