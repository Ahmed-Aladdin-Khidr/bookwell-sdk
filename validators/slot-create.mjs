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

// slot-create.mjs
var validate = validate10;
var slot_create_default = validate10;
var schema11 = { "type": "object", "additionalProperties": false, "required": ["practitionerId", "publicName", "publicNameAr", "startsAt", "durationMinutes", "kind", "confirmPublic", "requestId"], "properties": { "practitionerId": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "publicName": { "type": "string", "minLength": 2, "maxLength": 100 }, "publicNameAr": { "type": "string", "maxLength": 100 }, "startsAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "durationMinutes": { "type": "integer", "minimum": 5, "maximum": 180, "multipleOf": 5 }, "kind": { "type": "string", "enum": ["clinic", "video"] }, "confirmPublic": { "type": "boolean", "enum": [true] }, "requestId": { "type": "string", "minLength": 16, "maxLength": 64, "pattern": "^[a-zA-Z0-9_-]+$" } } };
var func2 = require_ucs2length().default;
var pattern0 = new RegExp("^[a-zA-Z0-9_-]+$", "u");
function validate10(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) {
  let vErrors = null;
  let errors = 0;
  if (errors === 0) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
      let missing0;
      if (data.practitionerId === void 0 && (missing0 = "practitionerId") || data.publicName === void 0 && (missing0 = "publicName") || data.publicNameAr === void 0 && (missing0 = "publicNameAr") || data.startsAt === void 0 && (missing0 = "startsAt") || data.durationMinutes === void 0 && (missing0 = "durationMinutes") || data.kind === void 0 && (missing0 = "kind") || data.confirmPublic === void 0 && (missing0 = "confirmPublic") || data.requestId === void 0 && (missing0 = "requestId")) {
        validate10.errors = [{ instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: missing0 }, message: "must have required property '" + missing0 + "'" }];
        return false;
      } else {
        const _errs1 = errors;
        for (const key0 in data) {
          if (!(key0 === "practitionerId" || key0 === "publicName" || key0 === "publicNameAr" || key0 === "startsAt" || key0 === "durationMinutes" || key0 === "kind" || key0 === "confirmPublic" || key0 === "requestId")) {
            validate10.errors = [{ instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" }];
            return false;
            break;
          }
        }
        if (_errs1 === errors) {
          if (data.practitionerId !== void 0) {
            let data0 = data.practitionerId;
            const _errs2 = errors;
            if (!(typeof data0 == "number" && (!(data0 % 1) && !isNaN(data0)) && isFinite(data0))) {
              validate10.errors = [{ instancePath: instancePath + "/practitionerId", schemaPath: "#/properties/practitionerId/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
              return false;
            }
            if (errors === _errs2) {
              if (typeof data0 == "number" && isFinite(data0)) {
                if (data0 > 9007199254740991 || isNaN(data0)) {
                  validate10.errors = [{ instancePath: instancePath + "/practitionerId", schemaPath: "#/properties/practitionerId/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                  return false;
                } else {
                  if (data0 < 1 || isNaN(data0)) {
                    validate10.errors = [{ instancePath: instancePath + "/practitionerId", schemaPath: "#/properties/practitionerId/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                    return false;
                  }
                }
              }
            }
            var valid0 = _errs2 === errors;
          } else {
            var valid0 = true;
          }
          if (valid0) {
            if (data.publicName !== void 0) {
              let data1 = data.publicName;
              const _errs4 = errors;
              if (errors === _errs4) {
                if (typeof data1 === "string") {
                  if (func2(data1) > 100) {
                    validate10.errors = [{ instancePath: instancePath + "/publicName", schemaPath: "#/properties/publicName/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                    return false;
                  } else {
                    if (func2(data1) < 2) {
                      validate10.errors = [{ instancePath: instancePath + "/publicName", schemaPath: "#/properties/publicName/minLength", keyword: "minLength", params: { limit: 2 }, message: "must NOT have fewer than 2 characters" }];
                      return false;
                    }
                  }
                } else {
                  validate10.errors = [{ instancePath: instancePath + "/publicName", schemaPath: "#/properties/publicName/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                  return false;
                }
              }
              var valid0 = _errs4 === errors;
            } else {
              var valid0 = true;
            }
            if (valid0) {
              if (data.publicNameAr !== void 0) {
                let data2 = data.publicNameAr;
                const _errs6 = errors;
                if (errors === _errs6) {
                  if (typeof data2 === "string") {
                    if (func2(data2) > 100) {
                      validate10.errors = [{ instancePath: instancePath + "/publicNameAr", schemaPath: "#/properties/publicNameAr/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                      return false;
                    }
                  } else {
                    validate10.errors = [{ instancePath: instancePath + "/publicNameAr", schemaPath: "#/properties/publicNameAr/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                    return false;
                  }
                }
                var valid0 = _errs6 === errors;
              } else {
                var valid0 = true;
              }
              if (valid0) {
                if (data.startsAt !== void 0) {
                  let data3 = data.startsAt;
                  const _errs8 = errors;
                  if (!(typeof data3 == "number" && (!(data3 % 1) && !isNaN(data3)) && isFinite(data3))) {
                    validate10.errors = [{ instancePath: instancePath + "/startsAt", schemaPath: "#/properties/startsAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                    return false;
                  }
                  if (errors === _errs8) {
                    if (typeof data3 == "number" && isFinite(data3)) {
                      if (data3 > 9007199254740991 || isNaN(data3)) {
                        validate10.errors = [{ instancePath: instancePath + "/startsAt", schemaPath: "#/properties/startsAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                        return false;
                      } else {
                        if (data3 < 1 || isNaN(data3)) {
                          validate10.errors = [{ instancePath: instancePath + "/startsAt", schemaPath: "#/properties/startsAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                          return false;
                        }
                      }
                    }
                  }
                  var valid0 = _errs8 === errors;
                } else {
                  var valid0 = true;
                }
                if (valid0) {
                  if (data.durationMinutes !== void 0) {
                    let data4 = data.durationMinutes;
                    const _errs10 = errors;
                    if (!(typeof data4 == "number" && (!(data4 % 1) && !isNaN(data4)) && isFinite(data4))) {
                      validate10.errors = [{ instancePath: instancePath + "/durationMinutes", schemaPath: "#/properties/durationMinutes/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                      return false;
                    }
                    if (errors === _errs10) {
                      if (typeof data4 == "number" && isFinite(data4)) {
                        if (data4 > 180 || isNaN(data4)) {
                          validate10.errors = [{ instancePath: instancePath + "/durationMinutes", schemaPath: "#/properties/durationMinutes/maximum", keyword: "maximum", params: { comparison: "<=", limit: 180 }, message: "must be <= 180" }];
                          return false;
                        } else {
                          if (data4 < 5 || isNaN(data4)) {
                            validate10.errors = [{ instancePath: instancePath + "/durationMinutes", schemaPath: "#/properties/durationMinutes/minimum", keyword: "minimum", params: { comparison: ">=", limit: 5 }, message: "must be >= 5" }];
                            return false;
                          } else {
                            let res0;
                            if (res0 = data4 / 5, res0 !== parseInt(res0)) {
                              validate10.errors = [{ instancePath: instancePath + "/durationMinutes", schemaPath: "#/properties/durationMinutes/multipleOf", keyword: "multipleOf", params: { multipleOf: 5 }, message: "must be multiple of 5" }];
                              return false;
                            }
                          }
                        }
                      }
                    }
                    var valid0 = _errs10 === errors;
                  } else {
                    var valid0 = true;
                  }
                  if (valid0) {
                    if (data.kind !== void 0) {
                      let data5 = data.kind;
                      const _errs12 = errors;
                      if (typeof data5 !== "string") {
                        validate10.errors = [{ instancePath: instancePath + "/kind", schemaPath: "#/properties/kind/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                        return false;
                      }
                      if (!(data5 === "clinic" || data5 === "video")) {
                        validate10.errors = [{ instancePath: instancePath + "/kind", schemaPath: "#/properties/kind/enum", keyword: "enum", params: { allowedValues: schema11.properties.kind.enum }, message: "must be equal to one of the allowed values" }];
                        return false;
                      }
                      var valid0 = _errs12 === errors;
                    } else {
                      var valid0 = true;
                    }
                    if (valid0) {
                      if (data.confirmPublic !== void 0) {
                        let data6 = data.confirmPublic;
                        const _errs14 = errors;
                        if (typeof data6 !== "boolean") {
                          validate10.errors = [{ instancePath: instancePath + "/confirmPublic", schemaPath: "#/properties/confirmPublic/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                          return false;
                        }
                        if (!(data6 === true)) {
                          validate10.errors = [{ instancePath: instancePath + "/confirmPublic", schemaPath: "#/properties/confirmPublic/enum", keyword: "enum", params: { allowedValues: schema11.properties.confirmPublic.enum }, message: "must be equal to one of the allowed values" }];
                          return false;
                        }
                        var valid0 = _errs14 === errors;
                      } else {
                        var valid0 = true;
                      }
                      if (valid0) {
                        if (data.requestId !== void 0) {
                          let data7 = data.requestId;
                          const _errs16 = errors;
                          if (errors === _errs16) {
                            if (typeof data7 === "string") {
                              if (func2(data7) > 64) {
                                validate10.errors = [{ instancePath: instancePath + "/requestId", schemaPath: "#/properties/requestId/maxLength", keyword: "maxLength", params: { limit: 64 }, message: "must NOT have more than 64 characters" }];
                                return false;
                              } else {
                                if (func2(data7) < 16) {
                                  validate10.errors = [{ instancePath: instancePath + "/requestId", schemaPath: "#/properties/requestId/minLength", keyword: "minLength", params: { limit: 16 }, message: "must NOT have fewer than 16 characters" }];
                                  return false;
                                } else {
                                  if (!pattern0.test(data7)) {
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
                          var valid0 = _errs16 === errors;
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
  slot_create_default as default,
  validate
};
