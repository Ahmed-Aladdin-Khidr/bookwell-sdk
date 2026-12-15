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

// ai-provider-disclosure.mjs
var validate = validate10;
var ai_provider_disclosure_default = validate10;
var schema11 = { "type": "object", "additionalProperties": false, "required": ["id", "providerName", "modelName", "mode", "dataSummary", "retentionSummary", "trainingSummary", "processingSummary", "policyUrls", "checkedAt"], "properties": { "id": { "type": "string", "minLength": 8, "maxLength": 80, "pattern": "^[A-Za-z0-9_-]+$" }, "providerName": { "type": "string", "minLength": 1, "maxLength": 100 }, "modelName": { "type": "string", "minLength": 1, "maxLength": 100 }, "mode": { "type": "string", "enum": ["session_bridge", "hosted_api", "self_hosted"] }, "dataSummary": { "type": "string", "minLength": 1, "maxLength": 800 }, "retentionSummary": { "type": "string", "minLength": 1, "maxLength": 800 }, "trainingSummary": { "type": "string", "minLength": 1, "maxLength": 800 }, "processingSummary": { "type": "string", "minLength": 1, "maxLength": 800 }, "policyUrls": { "type": "array", "minItems": 1, "maxItems": 4, "uniqueItems": true, "items": { "type": "string", "maxLength": 300, "pattern": "^https://[^\\s]+$" } }, "checkedAt": { "type": "string", "pattern": "^[0-9]{4}-[0-9]{2}-[0-9]{2}$" } } };
var func2 = Object.prototype.hasOwnProperty;
var func3 = require_ucs2length().default;
var pattern0 = new RegExp("^[A-Za-z0-9_-]+$", "u");
var pattern1 = new RegExp("^https://[^\\s]+$", "u");
var pattern2 = new RegExp("^[0-9]{4}-[0-9]{2}-[0-9]{2}$", "u");
function validate10(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) {
  let vErrors = null;
  let errors = 0;
  if (errors === 0) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
      let missing0;
      if (data.id === void 0 && (missing0 = "id") || data.providerName === void 0 && (missing0 = "providerName") || data.modelName === void 0 && (missing0 = "modelName") || data.mode === void 0 && (missing0 = "mode") || data.dataSummary === void 0 && (missing0 = "dataSummary") || data.retentionSummary === void 0 && (missing0 = "retentionSummary") || data.trainingSummary === void 0 && (missing0 = "trainingSummary") || data.processingSummary === void 0 && (missing0 = "processingSummary") || data.policyUrls === void 0 && (missing0 = "policyUrls") || data.checkedAt === void 0 && (missing0 = "checkedAt")) {
        validate10.errors = [{ instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: missing0 }, message: "must have required property '" + missing0 + "'" }];
        return false;
      } else {
        const _errs1 = errors;
        for (const key0 in data) {
          if (!func2.call(schema11.properties, key0)) {
            validate10.errors = [{ instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" }];
            return false;
            break;
          }
        }
        if (_errs1 === errors) {
          if (data.id !== void 0) {
            let data0 = data.id;
            const _errs2 = errors;
            if (errors === _errs2) {
              if (typeof data0 === "string") {
                if (func3(data0) > 80) {
                  validate10.errors = [{ instancePath: instancePath + "/id", schemaPath: "#/properties/id/maxLength", keyword: "maxLength", params: { limit: 80 }, message: "must NOT have more than 80 characters" }];
                  return false;
                } else {
                  if (func3(data0) < 8) {
                    validate10.errors = [{ instancePath: instancePath + "/id", schemaPath: "#/properties/id/minLength", keyword: "minLength", params: { limit: 8 }, message: "must NOT have fewer than 8 characters" }];
                    return false;
                  } else {
                    if (!pattern0.test(data0)) {
                      validate10.errors = [{ instancePath: instancePath + "/id", schemaPath: "#/properties/id/pattern", keyword: "pattern", params: { pattern: "^[A-Za-z0-9_-]+$" }, message: 'must match pattern "^[A-Za-z0-9_-]+$"' }];
                      return false;
                    }
                  }
                }
              } else {
                validate10.errors = [{ instancePath: instancePath + "/id", schemaPath: "#/properties/id/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                return false;
              }
            }
            var valid0 = _errs2 === errors;
          } else {
            var valid0 = true;
          }
          if (valid0) {
            if (data.providerName !== void 0) {
              let data1 = data.providerName;
              const _errs4 = errors;
              if (errors === _errs4) {
                if (typeof data1 === "string") {
                  if (func3(data1) > 100) {
                    validate10.errors = [{ instancePath: instancePath + "/providerName", schemaPath: "#/properties/providerName/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                    return false;
                  } else {
                    if (func3(data1) < 1) {
                      validate10.errors = [{ instancePath: instancePath + "/providerName", schemaPath: "#/properties/providerName/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                      return false;
                    }
                  }
                } else {
                  validate10.errors = [{ instancePath: instancePath + "/providerName", schemaPath: "#/properties/providerName/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                  return false;
                }
              }
              var valid0 = _errs4 === errors;
            } else {
              var valid0 = true;
            }
            if (valid0) {
              if (data.modelName !== void 0) {
                let data2 = data.modelName;
                const _errs6 = errors;
                if (errors === _errs6) {
                  if (typeof data2 === "string") {
                    if (func3(data2) > 100) {
                      validate10.errors = [{ instancePath: instancePath + "/modelName", schemaPath: "#/properties/modelName/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                      return false;
                    } else {
                      if (func3(data2) < 1) {
                        validate10.errors = [{ instancePath: instancePath + "/modelName", schemaPath: "#/properties/modelName/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                        return false;
                      }
                    }
                  } else {
                    validate10.errors = [{ instancePath: instancePath + "/modelName", schemaPath: "#/properties/modelName/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                    return false;
                  }
                }
                var valid0 = _errs6 === errors;
              } else {
                var valid0 = true;
              }
              if (valid0) {
                if (data.mode !== void 0) {
                  let data3 = data.mode;
                  const _errs8 = errors;
                  if (typeof data3 !== "string") {
                    validate10.errors = [{ instancePath: instancePath + "/mode", schemaPath: "#/properties/mode/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                    return false;
                  }
                  if (!(data3 === "session_bridge" || data3 === "hosted_api" || data3 === "self_hosted")) {
                    validate10.errors = [{ instancePath: instancePath + "/mode", schemaPath: "#/properties/mode/enum", keyword: "enum", params: { allowedValues: schema11.properties.mode.enum }, message: "must be equal to one of the allowed values" }];
                    return false;
                  }
                  var valid0 = _errs8 === errors;
                } else {
                  var valid0 = true;
                }
                if (valid0) {
                  if (data.dataSummary !== void 0) {
                    let data4 = data.dataSummary;
                    const _errs10 = errors;
                    if (errors === _errs10) {
                      if (typeof data4 === "string") {
                        if (func3(data4) > 800) {
                          validate10.errors = [{ instancePath: instancePath + "/dataSummary", schemaPath: "#/properties/dataSummary/maxLength", keyword: "maxLength", params: { limit: 800 }, message: "must NOT have more than 800 characters" }];
                          return false;
                        } else {
                          if (func3(data4) < 1) {
                            validate10.errors = [{ instancePath: instancePath + "/dataSummary", schemaPath: "#/properties/dataSummary/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                            return false;
                          }
                        }
                      } else {
                        validate10.errors = [{ instancePath: instancePath + "/dataSummary", schemaPath: "#/properties/dataSummary/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                        return false;
                      }
                    }
                    var valid0 = _errs10 === errors;
                  } else {
                    var valid0 = true;
                  }
                  if (valid0) {
                    if (data.retentionSummary !== void 0) {
                      let data5 = data.retentionSummary;
                      const _errs12 = errors;
                      if (errors === _errs12) {
                        if (typeof data5 === "string") {
                          if (func3(data5) > 800) {
                            validate10.errors = [{ instancePath: instancePath + "/retentionSummary", schemaPath: "#/properties/retentionSummary/maxLength", keyword: "maxLength", params: { limit: 800 }, message: "must NOT have more than 800 characters" }];
                            return false;
                          } else {
                            if (func3(data5) < 1) {
                              validate10.errors = [{ instancePath: instancePath + "/retentionSummary", schemaPath: "#/properties/retentionSummary/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                              return false;
                            }
                          }
                        } else {
                          validate10.errors = [{ instancePath: instancePath + "/retentionSummary", schemaPath: "#/properties/retentionSummary/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                          return false;
                        }
                      }
                      var valid0 = _errs12 === errors;
                    } else {
                      var valid0 = true;
                    }
                    if (valid0) {
                      if (data.trainingSummary !== void 0) {
                        let data6 = data.trainingSummary;
                        const _errs14 = errors;
                        if (errors === _errs14) {
                          if (typeof data6 === "string") {
                            if (func3(data6) > 800) {
                              validate10.errors = [{ instancePath: instancePath + "/trainingSummary", schemaPath: "#/properties/trainingSummary/maxLength", keyword: "maxLength", params: { limit: 800 }, message: "must NOT have more than 800 characters" }];
                              return false;
                            } else {
                              if (func3(data6) < 1) {
                                validate10.errors = [{ instancePath: instancePath + "/trainingSummary", schemaPath: "#/properties/trainingSummary/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                return false;
                              }
                            }
                          } else {
                            validate10.errors = [{ instancePath: instancePath + "/trainingSummary", schemaPath: "#/properties/trainingSummary/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                            return false;
                          }
                        }
                        var valid0 = _errs14 === errors;
                      } else {
                        var valid0 = true;
                      }
                      if (valid0) {
                        if (data.processingSummary !== void 0) {
                          let data7 = data.processingSummary;
                          const _errs16 = errors;
                          if (errors === _errs16) {
                            if (typeof data7 === "string") {
                              if (func3(data7) > 800) {
                                validate10.errors = [{ instancePath: instancePath + "/processingSummary", schemaPath: "#/properties/processingSummary/maxLength", keyword: "maxLength", params: { limit: 800 }, message: "must NOT have more than 800 characters" }];
                                return false;
                              } else {
                                if (func3(data7) < 1) {
                                  validate10.errors = [{ instancePath: instancePath + "/processingSummary", schemaPath: "#/properties/processingSummary/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                  return false;
                                }
                              }
                            } else {
                              validate10.errors = [{ instancePath: instancePath + "/processingSummary", schemaPath: "#/properties/processingSummary/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                              return false;
                            }
                          }
                          var valid0 = _errs16 === errors;
                        } else {
                          var valid0 = true;
                        }
                        if (valid0) {
                          if (data.policyUrls !== void 0) {
                            let data8 = data.policyUrls;
                            const _errs18 = errors;
                            if (errors === _errs18) {
                              if (Array.isArray(data8)) {
                                if (data8.length > 4) {
                                  validate10.errors = [{ instancePath: instancePath + "/policyUrls", schemaPath: "#/properties/policyUrls/maxItems", keyword: "maxItems", params: { limit: 4 }, message: "must NOT have more than 4 items" }];
                                  return false;
                                } else {
                                  if (data8.length < 1) {
                                    validate10.errors = [{ instancePath: instancePath + "/policyUrls", schemaPath: "#/properties/policyUrls/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" }];
                                    return false;
                                  } else {
                                    var valid1 = true;
                                    const len0 = data8.length;
                                    for (let i0 = 0; i0 < len0; i0++) {
                                      let data9 = data8[i0];
                                      const _errs20 = errors;
                                      if (errors === _errs20) {
                                        if (typeof data9 === "string") {
                                          if (func3(data9) > 300) {
                                            validate10.errors = [{ instancePath: instancePath + "/policyUrls/" + i0, schemaPath: "#/properties/policyUrls/items/maxLength", keyword: "maxLength", params: { limit: 300 }, message: "must NOT have more than 300 characters" }];
                                            return false;
                                          } else {
                                            if (!pattern1.test(data9)) {
                                              validate10.errors = [{ instancePath: instancePath + "/policyUrls/" + i0, schemaPath: "#/properties/policyUrls/items/pattern", keyword: "pattern", params: { pattern: "^https://[^\\s]+$" }, message: 'must match pattern "^https://[^\\s]+$"' }];
                                              return false;
                                            }
                                          }
                                        } else {
                                          validate10.errors = [{ instancePath: instancePath + "/policyUrls/" + i0, schemaPath: "#/properties/policyUrls/items/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                          return false;
                                        }
                                      }
                                      var valid1 = _errs20 === errors;
                                      if (!valid1) {
                                        break;
                                      }
                                    }
                                    if (valid1) {
                                      let i1 = data8.length;
                                      let j0;
                                      if (i1 > 1) {
                                        const indices0 = {};
                                        for (; i1--; ) {
                                          let item0 = data8[i1];
                                          if (typeof item0 !== "string") {
                                            continue;
                                          }
                                          if (typeof indices0[item0] == "number") {
                                            j0 = indices0[item0];
                                            validate10.errors = [{ instancePath: instancePath + "/policyUrls", schemaPath: "#/properties/policyUrls/uniqueItems", keyword: "uniqueItems", params: { i: i1, j: j0 }, message: "must NOT have duplicate items (items ## " + j0 + " and " + i1 + " are identical)" }];
                                            return false;
                                            break;
                                          }
                                          indices0[item0] = i1;
                                        }
                                      }
                                    }
                                  }
                                }
                              } else {
                                validate10.errors = [{ instancePath: instancePath + "/policyUrls", schemaPath: "#/properties/policyUrls/type", keyword: "type", params: { type: "array" }, message: "must be array" }];
                                return false;
                              }
                            }
                            var valid0 = _errs18 === errors;
                          } else {
                            var valid0 = true;
                          }
                          if (valid0) {
                            if (data.checkedAt !== void 0) {
                              let data10 = data.checkedAt;
                              const _errs22 = errors;
                              if (errors === _errs22) {
                                if (typeof data10 === "string") {
                                  if (!pattern2.test(data10)) {
                                    validate10.errors = [{ instancePath: instancePath + "/checkedAt", schemaPath: "#/properties/checkedAt/pattern", keyword: "pattern", params: { pattern: "^[0-9]{4}-[0-9]{2}-[0-9]{2}$" }, message: 'must match pattern "^[0-9]{4}-[0-9]{2}-[0-9]{2}$"' }];
                                    return false;
                                  }
                                } else {
                                  validate10.errors = [{ instancePath: instancePath + "/checkedAt", schemaPath: "#/properties/checkedAt/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                  return false;
                                }
                              }
                              var valid0 = _errs22 === errors;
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
  ai_provider_disclosure_default as default,
  validate
};
