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

// appointment-create.mjs
var validate = validate10;
var appointment_create_default = validate10;
var schema11 = { "type": "object", "additionalProperties": false, "required": ["slotId", "confirmClinicAccess", "confirmClinicApproval", "patientPhone", "requestId"], "properties": { "slotId": { "type": "string", "pattern": "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, "confirmClinicAccess": { "type": "boolean", "enum": [true] }, "confirmClinicApproval": { "type": "boolean", "enum": [true], "description": "Client shows that submission is a request requiring clinic approval, not a confirmed booking. Older clients must upgrade before creating requests." }, "patientPhone": { "type": "string", "minLength": 8, "maxLength": 16, "pattern": "^\\+[1-9][0-9]{6,14}$", "description": "Required appointment contact number in international format. Private clinic contact data, never AI context or analytics. Ownership is not SMS-verified." }, "patientName": { "type": "string", "maxLength": 100, "description": "Optional patient-provided contact name for this request; missing or empty is allowed. Never AI context or analytics." }, "requestId": { "type": "string", "minLength": 16, "maxLength": 64, "pattern": "^[a-zA-Z0-9_-]+$" } } };
var pattern0 = new RegExp("^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$", "u");
var pattern1 = new RegExp("^\\+[1-9][0-9]{6,14}$", "u");
var pattern2 = new RegExp("^[a-zA-Z0-9_-]+$", "u");
var func2 = require_ucs2length().default;
function validate10(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) {
  let vErrors = null;
  let errors = 0;
  if (errors === 0) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
      let missing0;
      if (data.slotId === void 0 && (missing0 = "slotId") || data.confirmClinicAccess === void 0 && (missing0 = "confirmClinicAccess") || data.confirmClinicApproval === void 0 && (missing0 = "confirmClinicApproval") || data.patientPhone === void 0 && (missing0 = "patientPhone") || data.requestId === void 0 && (missing0 = "requestId")) {
        validate10.errors = [{ instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: missing0 }, message: "must have required property '" + missing0 + "'" }];
        return false;
      } else {
        const _errs1 = errors;
        for (const key0 in data) {
          if (!(key0 === "slotId" || key0 === "confirmClinicAccess" || key0 === "confirmClinicApproval" || key0 === "patientPhone" || key0 === "patientName" || key0 === "requestId")) {
            validate10.errors = [{ instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" }];
            return false;
            break;
          }
        }
        if (_errs1 === errors) {
          if (data.slotId !== void 0) {
            let data0 = data.slotId;
            const _errs2 = errors;
            if (errors === _errs2) {
              if (typeof data0 === "string") {
                if (!pattern0.test(data0)) {
                  validate10.errors = [{ instancePath: instancePath + "/slotId", schemaPath: "#/properties/slotId/pattern", keyword: "pattern", params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, message: 'must match pattern "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$"' }];
                  return false;
                }
              } else {
                validate10.errors = [{ instancePath: instancePath + "/slotId", schemaPath: "#/properties/slotId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                return false;
              }
            }
            var valid0 = _errs2 === errors;
          } else {
            var valid0 = true;
          }
          if (valid0) {
            if (data.confirmClinicAccess !== void 0) {
              let data1 = data.confirmClinicAccess;
              const _errs4 = errors;
              if (typeof data1 !== "boolean") {
                validate10.errors = [{ instancePath: instancePath + "/confirmClinicAccess", schemaPath: "#/properties/confirmClinicAccess/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                return false;
              }
              if (!(data1 === true)) {
                validate10.errors = [{ instancePath: instancePath + "/confirmClinicAccess", schemaPath: "#/properties/confirmClinicAccess/enum", keyword: "enum", params: { allowedValues: schema11.properties.confirmClinicAccess.enum }, message: "must be equal to one of the allowed values" }];
                return false;
              }
              var valid0 = _errs4 === errors;
            } else {
              var valid0 = true;
            }
            if (valid0) {
              if (data.confirmClinicApproval !== void 0) {
                let data2 = data.confirmClinicApproval;
                const _errs6 = errors;
                if (typeof data2 !== "boolean") {
                  validate10.errors = [{ instancePath: instancePath + "/confirmClinicApproval", schemaPath: "#/properties/confirmClinicApproval/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                  return false;
                }
                if (!(data2 === true)) {
                  validate10.errors = [{ instancePath: instancePath + "/confirmClinicApproval", schemaPath: "#/properties/confirmClinicApproval/enum", keyword: "enum", params: { allowedValues: schema11.properties.confirmClinicApproval.enum }, message: "must be equal to one of the allowed values" }];
                  return false;
                }
                var valid0 = _errs6 === errors;
              } else {
                var valid0 = true;
              }
              if (valid0) {
                if (data.patientPhone !== void 0) {
                  let data3 = data.patientPhone;
                  const _errs8 = errors;
                  if (errors === _errs8) {
                    if (typeof data3 === "string") {
                      if (func2(data3) > 16) {
                        validate10.errors = [{ instancePath: instancePath + "/patientPhone", schemaPath: "#/properties/patientPhone/maxLength", keyword: "maxLength", params: { limit: 16 }, message: "must NOT have more than 16 characters" }];
                        return false;
                      } else {
                        if (func2(data3) < 8) {
                          validate10.errors = [{ instancePath: instancePath + "/patientPhone", schemaPath: "#/properties/patientPhone/minLength", keyword: "minLength", params: { limit: 8 }, message: "must NOT have fewer than 8 characters" }];
                          return false;
                        } else {
                          if (!pattern1.test(data3)) {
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
                  var valid0 = _errs8 === errors;
                } else {
                  var valid0 = true;
                }
                if (valid0) {
                  if (data.patientName !== void 0) {
                    let data4 = data.patientName;
                    const _errs10 = errors;
                    if (errors === _errs10) {
                      if (typeof data4 === "string") {
                        if (func2(data4) > 100) {
                          validate10.errors = [{ instancePath: instancePath + "/patientName", schemaPath: "#/properties/patientName/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                          return false;
                        }
                      } else {
                        validate10.errors = [{ instancePath: instancePath + "/patientName", schemaPath: "#/properties/patientName/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                        return false;
                      }
                    }
                    var valid0 = _errs10 === errors;
                  } else {
                    var valid0 = true;
                  }
                  if (valid0) {
                    if (data.requestId !== void 0) {
                      let data5 = data.requestId;
                      const _errs12 = errors;
                      if (errors === _errs12) {
                        if (typeof data5 === "string") {
                          if (func2(data5) > 64) {
                            validate10.errors = [{ instancePath: instancePath + "/requestId", schemaPath: "#/properties/requestId/maxLength", keyword: "maxLength", params: { limit: 64 }, message: "must NOT have more than 64 characters" }];
                            return false;
                          } else {
                            if (func2(data5) < 16) {
                              validate10.errors = [{ instancePath: instancePath + "/requestId", schemaPath: "#/properties/requestId/minLength", keyword: "minLength", params: { limit: 16 }, message: "must NOT have fewer than 16 characters" }];
                              return false;
                            } else {
                              if (!pattern2.test(data5)) {
                                validate10.errors = [{ instancePath: instancePath + "/requestId", schemaPath: "#/properties/requestId/pattern", keyword: "pattern", params: { pattern: "^[a-zA-Z0-9_-]+$" }, message: 'must match pattern "^[a-zA-Z0-9_-]+$"' }];
                                return false;
                              }
                            }
                          }
                        } else {
                          validate10.errors = [{ instancePath: instancePath + "/requestId", schemaPath: "#/properties/requestId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                          return false;
                        }
                      }
                      var valid0 = _errs12 === errors;
                    } else {
                      var valid0 = true;
                    }
                  }
                }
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
  appointment_create_default as default,
  validate
};
