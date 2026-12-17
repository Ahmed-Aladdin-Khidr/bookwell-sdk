// Generated from spec/openapi.yaml. Do not edit.
var __getOwnPropNames = Object.getOwnPropertyNames;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};

// node_modules/ajv/dist/runtime/ucs2length.js
var require_ucs2length = __commonJS({
  "node_modules/ajv/dist/runtime/ucs2length.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    function ucs2length(str) {
      const len = str.length;
      let length = 0;
      let pos = 0;
      let value;
      while (pos < len) {
        length++;
        value = str.charCodeAt(pos++);
        if (value >= 55296 && value <= 56319 && pos < len) {
          value = str.charCodeAt(pos);
          if ((value & 64512) === 56320)
            pos++;
        }
      }
      return length;
    }
    exports.default = ucs2length;
    ucs2length.code = 'require("ajv/dist/runtime/ucs2length").default';
  }
});

// check-in-confirmation.mjs
var validate = validate10;
var check_in_confirmation_default = validate10;
var schema11 = { "type": "object", "additionalProperties": false, "required": ["confirmPresent", "patientPhone"], "properties": { "confirmPresent": { "type": "boolean", "enum": [true], "description": "Receptionist or owner has verified physical patient presence." }, "patientPhone": { "type": "string", "minLength": 8, "maxLength": 16, "pattern": "^\\+[1-9][0-9]{6,14}$", "description": "Private clinic contact, never AI context or analytics. No SMS ownership verification in early access." }, "patientName": { "type": "string", "minLength": 1, "maxLength": 100, "pattern": "\\S", "description": "Only needed for an older booking without a saved contact name." } }, "description": "Current owner/office assistant matches the phone supplied at reception and asserts physical presence. Also confirms the booking if not already confirmed; no pre-visit confirmation or phone OTP prerequisite." };
var func2 = require_ucs2length().default;
var pattern0 = new RegExp("^\\+[1-9][0-9]{6,14}$", "u");
var pattern1 = new RegExp("\\S", "u");
function validate10(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) {
  let vErrors = null;
  let errors = 0;
  if (errors === 0) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
      let missing0;
      if (data.confirmPresent === void 0 && (missing0 = "confirmPresent") || data.patientPhone === void 0 && (missing0 = "patientPhone")) {
        validate10.errors = [{ instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: missing0 }, message: "must have required property '" + missing0 + "'" }];
        return false;
      } else {
        const _errs1 = errors;
        for (const key0 in data) {
          if (!(key0 === "confirmPresent" || key0 === "patientPhone" || key0 === "patientName")) {
            validate10.errors = [{ instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" }];
            return false;
            break;
          }
        }
        if (_errs1 === errors) {
          if (data.confirmPresent !== void 0) {
            let data0 = data.confirmPresent;
            const _errs2 = errors;
            if (typeof data0 !== "boolean") {
              validate10.errors = [{ instancePath: instancePath + "/confirmPresent", schemaPath: "#/properties/confirmPresent/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
              return false;
            }
            if (!(data0 === true)) {
              validate10.errors = [{ instancePath: instancePath + "/confirmPresent", schemaPath: "#/properties/confirmPresent/enum", keyword: "enum", params: { allowedValues: schema11.properties.confirmPresent.enum }, message: "must be equal to one of the allowed values" }];
              return false;
            }
            var valid0 = _errs2 === errors;
          } else {
            var valid0 = true;
          }
          if (valid0) {
            if (data.patientPhone !== void 0) {
              let data1 = data.patientPhone;
              const _errs4 = errors;
              if (errors === _errs4) {
                if (typeof data1 === "string") {
                  if (func2(data1) > 16) {
                    validate10.errors = [{ instancePath: instancePath + "/patientPhone", schemaPath: "#/properties/patientPhone/maxLength", keyword: "maxLength", params: { limit: 16 }, message: "must NOT have more than 16 characters" }];
                    return false;
                  } else {
                    if (func2(data1) < 8) {
                      validate10.errors = [{ instancePath: instancePath + "/patientPhone", schemaPath: "#/properties/patientPhone/minLength", keyword: "minLength", params: { limit: 8 }, message: "must NOT have fewer than 8 characters" }];
                      return false;
                    } else {
                      if (!pattern0.test(data1)) {
                        validate10.errors = [{ instancePath: instancePath + "/patientPhone", schemaPath: "#/properties/patientPhone/pattern", keyword: "pattern", params: { pattern: "^\\+[1-9][0-9]{6,14}$" }, message: 'must match pattern "^\\+[1-9][0-9]{6,14}$"' }];
                        return false;
                      }
                    }
                  }
                } else {
                  validate10.errors = [{ instancePath: instancePath + "/patientPhone", schemaPath: "#/properties/patientPhone/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                  return false;
                }
              }
              var valid0 = _errs4 === errors;
            } else {
              var valid0 = true;
            }
            if (valid0) {
              if (data.patientName !== void 0) {
                let data2 = data.patientName;
                const _errs6 = errors;
                if (errors === _errs6) {
                  if (typeof data2 === "string") {
                    if (func2(data2) > 100) {
                      validate10.errors = [{ instancePath: instancePath + "/patientName", schemaPath: "#/properties/patientName/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                      return false;
                    } else {
                      if (func2(data2) < 1) {
                        validate10.errors = [{ instancePath: instancePath + "/patientName", schemaPath: "#/properties/patientName/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                        return false;
                      } else {
                        if (!pattern1.test(data2)) {
                          validate10.errors = [{ instancePath: instancePath + "/patientName", schemaPath: "#/properties/patientName/pattern", keyword: "pattern", params: { pattern: "\\S" }, message: 'must match pattern "\\S"' }];
                          return false;
                        }
                      }
                    }
                  } else {
                    validate10.errors = [{ instancePath: instancePath + "/patientName", schemaPath: "#/properties/patientName/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                    return false;
                  }
                }
                var valid0 = _errs6 === errors;
              } else {
                var valid0 = true;
              }
            }
          }
        }
      }
    } else {
      validate10.errors = [{ instancePath, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
      return false;
    }
  }
  validate10.errors = vErrors;
  return errors === 0;
}
export {
  check_in_confirmation_default as default,
  validate
};
