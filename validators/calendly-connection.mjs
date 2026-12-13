// Generated from spec/openapi.yaml. Do not edit.
var __getOwnPropNames = Object.getOwnPropertyNames;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};

// ../bookwell-sdk-push-pr/node_modules/ajv/dist/runtime/ucs2length.js
var require_ucs2length = __commonJS({
  "../bookwell-sdk-push-pr/node_modules/ajv/dist/runtime/ucs2length.js"(exports) {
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

// calendly-connection.mjs
var validate = validate10;
var calendly_connection_default = validate10;
var schema11 = { "type": "object", "additionalProperties": false, "required": ["status", "version", "providerName", "providerEmail", "connectedAt", "authorizationExpiresAt", "revocationPending"], "properties": { "status": { "type": "string", "enum": ["not_connected", "authorizing", "pending_confirmation", "connected", "reconnect_required"] }, "version": { "type": "integer", "format": "int64", "minimum": 0, "maximum": 9007199254740991 }, "providerName": { "type": "string", "nullable": true, "maxLength": 100 }, "providerEmail": { "type": "string", "nullable": true, "maxLength": 254, "pattern": "^[^\\s@]+@(?=[^\\s@].*\\.[^\\s@])[^\\s@]+$" }, "connectedAt": { "type": "integer", "format": "int64", "nullable": true, "minimum": 1, "maximum": 9007199254740991 }, "authorizationExpiresAt": { "type": "integer", "format": "int64", "nullable": true, "minimum": 1, "maximum": 9007199254740991 }, "revocationPending": { "type": "boolean" } } };
var func2 = require_ucs2length().default;
var pattern0 = new RegExp("^[^\\s@]+@(?=[^\\s@].*\\.[^\\s@])[^\\s@]+$", "u");
function validate10(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) {
  let vErrors = null;
  let errors = 0;
  if (errors === 0) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
      let missing0;
      if (data.status === void 0 && (missing0 = "status") || data.version === void 0 && (missing0 = "version") || data.providerName === void 0 && (missing0 = "providerName") || data.providerEmail === void 0 && (missing0 = "providerEmail") || data.connectedAt === void 0 && (missing0 = "connectedAt") || data.authorizationExpiresAt === void 0 && (missing0 = "authorizationExpiresAt") || data.revocationPending === void 0 && (missing0 = "revocationPending")) {
        validate10.errors = [{ instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: missing0 }, message: "must have required property '" + missing0 + "'" }];
        return false;
      } else {
        const _errs1 = errors;
        for (const key0 in data) {
          if (!(key0 === "status" || key0 === "version" || key0 === "providerName" || key0 === "providerEmail" || key0 === "connectedAt" || key0 === "authorizationExpiresAt" || key0 === "revocationPending")) {
            validate10.errors = [{ instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" }];
            return false;
            break;
          }
        }
        if (_errs1 === errors) {
          if (data.status !== void 0) {
            let data0 = data.status;
            const _errs2 = errors;
            if (typeof data0 !== "string") {
              validate10.errors = [{ instancePath: instancePath + "/status", schemaPath: "#/properties/status/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
              return false;
            }
            if (!(data0 === "not_connected" || data0 === "authorizing" || data0 === "pending_confirmation" || data0 === "connected" || data0 === "reconnect_required")) {
              validate10.errors = [{ instancePath: instancePath + "/status", schemaPath: "#/properties/status/enum", keyword: "enum", params: { allowedValues: schema11.properties.status.enum }, message: "must be equal to one of the allowed values" }];
              return false;
            }
            var valid0 = _errs2 === errors;
          } else {
            var valid0 = true;
          }
          if (valid0) {
            if (data.version !== void 0) {
              let data1 = data.version;
              const _errs4 = errors;
              if (!(typeof data1 == "number" && (!(data1 % 1) && !isNaN(data1)) && isFinite(data1))) {
                validate10.errors = [{ instancePath: instancePath + "/version", schemaPath: "#/properties/version/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                return false;
              }
              if (errors === _errs4) {
                if (typeof data1 == "number" && isFinite(data1)) {
                  if (data1 > 9007199254740991 || isNaN(data1)) {
                    validate10.errors = [{ instancePath: instancePath + "/version", schemaPath: "#/properties/version/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                    return false;
                  } else {
                    if (data1 < 0 || isNaN(data1)) {
                      validate10.errors = [{ instancePath: instancePath + "/version", schemaPath: "#/properties/version/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" }];
                      return false;
                    }
                  }
                }
              }
              var valid0 = _errs4 === errors;
            } else {
              var valid0 = true;
            }
            if (valid0) {
              if (data.providerName !== void 0) {
                let data2 = data.providerName;
                const _errs6 = errors;
                if (typeof data2 !== "string" && data2 !== null) {
                  validate10.errors = [{ instancePath: instancePath + "/providerName", schemaPath: "#/properties/providerName/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                  return false;
                }
                if (errors === _errs6) {
                  if (typeof data2 === "string") {
                    if (func2(data2) > 100) {
                      validate10.errors = [{ instancePath: instancePath + "/providerName", schemaPath: "#/properties/providerName/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                      return false;
                    }
                  }
                }
                var valid0 = _errs6 === errors;
              } else {
                var valid0 = true;
              }
              if (valid0) {
                if (data.providerEmail !== void 0) {
                  let data3 = data.providerEmail;
                  const _errs9 = errors;
                  if (typeof data3 !== "string" && data3 !== null) {
                    validate10.errors = [{ instancePath: instancePath + "/providerEmail", schemaPath: "#/properties/providerEmail/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                    return false;
                  }
                  if (errors === _errs9) {
                    if (typeof data3 === "string") {
                      if (func2(data3) > 254) {
                        validate10.errors = [{ instancePath: instancePath + "/providerEmail", schemaPath: "#/properties/providerEmail/maxLength", keyword: "maxLength", params: { limit: 254 }, message: "must NOT have more than 254 characters" }];
                        return false;
                      } else {
                        if (!pattern0.test(data3)) {
                          validate10.errors = [{ instancePath: instancePath + "/providerEmail", schemaPath: "#/properties/providerEmail/pattern", keyword: "pattern", params: { pattern: "^[^\\s@]+@(?=[^\\s@].*\\.[^\\s@])[^\\s@]+$" }, message: 'must match pattern "^[^\\s@]+@(?=[^\\s@].*\\.[^\\s@])[^\\s@]+$"' }];
                          return false;
                        }
                      }
                    }
                  }
                  var valid0 = _errs9 === errors;
                } else {
                  var valid0 = true;
                }
                if (valid0) {
                  if (data.connectedAt !== void 0) {
                    let data4 = data.connectedAt;
                    const _errs12 = errors;
                    if (!(typeof data4 == "number" && (!(data4 % 1) && !isNaN(data4)) && isFinite(data4)) && data4 !== null) {
                      validate10.errors = [{ instancePath: instancePath + "/connectedAt", schemaPath: "#/properties/connectedAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                      return false;
                    }
                    if (errors === _errs12) {
                      if (typeof data4 == "number" && isFinite(data4)) {
                        if (data4 > 9007199254740991 || isNaN(data4)) {
                          validate10.errors = [{ instancePath: instancePath + "/connectedAt", schemaPath: "#/properties/connectedAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                          return false;
                        } else {
                          if (data4 < 1 || isNaN(data4)) {
                            validate10.errors = [{ instancePath: instancePath + "/connectedAt", schemaPath: "#/properties/connectedAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                            return false;
                          }
                        }
                      }
                    }
                    var valid0 = _errs12 === errors;
                  } else {
                    var valid0 = true;
                  }
                  if (valid0) {
                    if (data.authorizationExpiresAt !== void 0) {
                      let data5 = data.authorizationExpiresAt;
                      const _errs15 = errors;
                      if (!(typeof data5 == "number" && (!(data5 % 1) && !isNaN(data5)) && isFinite(data5)) && data5 !== null) {
                        validate10.errors = [{ instancePath: instancePath + "/authorizationExpiresAt", schemaPath: "#/properties/authorizationExpiresAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                        return false;
                      }
                      if (errors === _errs15) {
                        if (typeof data5 == "number" && isFinite(data5)) {
                          if (data5 > 9007199254740991 || isNaN(data5)) {
                            validate10.errors = [{ instancePath: instancePath + "/authorizationExpiresAt", schemaPath: "#/properties/authorizationExpiresAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                            return false;
                          } else {
                            if (data5 < 1 || isNaN(data5)) {
                              validate10.errors = [{ instancePath: instancePath + "/authorizationExpiresAt", schemaPath: "#/properties/authorizationExpiresAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                              return false;
                            }
                          }
                        }
                      }
                      var valid0 = _errs15 === errors;
                    } else {
                      var valid0 = true;
                    }
                    if (valid0) {
                      if (data.revocationPending !== void 0) {
                        const _errs18 = errors;
                        if (typeof data.revocationPending !== "boolean") {
                          validate10.errors = [{ instancePath: instancePath + "/revocationPending", schemaPath: "#/properties/revocationPending/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                          return false;
                        }
                        var valid0 = _errs18 === errors;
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
  calendly_connection_default as default,
  validate
};
