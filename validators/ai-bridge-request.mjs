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

// ai-bridge-request.mjs
var validate = validate10;
var ai_bridge_request_default = validate10;
var schema11 = { "type": "object", "additionalProperties": false, "required": ["version", "requestId", "contextDigest", "disclosureId", "language", "message", "allowedTools", "choices", "disclosureDigest"], "properties": { "version": { "type": "integer", "enum": [1] }, "requestId": { "type": "string", "pattern": "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, "contextDigest": { "type": "string", "pattern": "^[a-f0-9]{64}$" }, "disclosureId": { "type": "string", "minLength": 8, "maxLength": 80, "pattern": "^[A-Za-z0-9_-]+$" }, "language": { "type": "string", "enum": ["en", "ar"] }, "message": { "type": "string", "minLength": 1, "maxLength": 1600 }, "allowedTools": { "type": "array", "minItems": 1, "maxItems": 6, "uniqueItems": true, "items": { "type": "string", "enum": ["clarify", "find_clinics", "find_slots", "prepare_booking", "read_schedule", "answer_product_question"] } }, "choices": { "type": "array", "maxItems": 20, "items": { "type": "object", "additionalProperties": false, "required": ["ref", "kind"], "properties": { "ref": { "type": "string", "minLength": 8, "maxLength": 80, "pattern": "^[A-Za-z0-9_-]+$" }, "kind": { "type": "string", "enum": ["clinic", "slot", "source"] } } } }, "disclosureDigest": { "type": "string", "pattern": "^[a-f0-9]{64}$" } } };
var func2 = Object.prototype.hasOwnProperty;
var func3 = require_ucs2length().default;
var pattern0 = new RegExp("^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$", "u");
var pattern1 = new RegExp("^[a-f0-9]{64}$", "u");
var pattern2 = new RegExp("^[A-Za-z0-9_-]+$", "u");
function validate10(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) {
  let vErrors = null;
  let errors = 0;
  if (errors === 0) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
      let missing0;
      if (data.version === void 0 && (missing0 = "version") || data.requestId === void 0 && (missing0 = "requestId") || data.contextDigest === void 0 && (missing0 = "contextDigest") || data.disclosureId === void 0 && (missing0 = "disclosureId") || data.language === void 0 && (missing0 = "language") || data.message === void 0 && (missing0 = "message") || data.allowedTools === void 0 && (missing0 = "allowedTools") || data.choices === void 0 && (missing0 = "choices") || data.disclosureDigest === void 0 && (missing0 = "disclosureDigest")) {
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
          if (data.version !== void 0) {
            let data0 = data.version;
            const _errs2 = errors;
            if (!(typeof data0 == "number" && (!(data0 % 1) && !isNaN(data0)) && isFinite(data0))) {
              validate10.errors = [{ instancePath: instancePath + "/version", schemaPath: "#/properties/version/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
              return false;
            }
            if (!(data0 === 1)) {
              validate10.errors = [{ instancePath: instancePath + "/version", schemaPath: "#/properties/version/enum", keyword: "enum", params: { allowedValues: schema11.properties.version.enum }, message: "must be equal to one of the allowed values" }];
              return false;
            }
            var valid0 = _errs2 === errors;
          } else {
            var valid0 = true;
          }
          if (valid0) {
            if (data.requestId !== void 0) {
              let data1 = data.requestId;
              const _errs4 = errors;
              if (errors === _errs4) {
                if (typeof data1 === "string") {
                  if (!pattern0.test(data1)) {
                    validate10.errors = [{ instancePath: instancePath + "/requestId", schemaPath: "#/properties/requestId/pattern", keyword: "pattern", params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, message: 'must match pattern "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$"' }];
                    return false;
                  }
                } else {
                  validate10.errors = [{ instancePath: instancePath + "/requestId", schemaPath: "#/properties/requestId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                  return false;
                }
              }
              var valid0 = _errs4 === errors;
            } else {
              var valid0 = true;
            }
            if (valid0) {
              if (data.contextDigest !== void 0) {
                let data2 = data.contextDigest;
                const _errs6 = errors;
                if (errors === _errs6) {
                  if (typeof data2 === "string") {
                    if (!pattern1.test(data2)) {
                      validate10.errors = [{ instancePath: instancePath + "/contextDigest", schemaPath: "#/properties/contextDigest/pattern", keyword: "pattern", params: { pattern: "^[a-f0-9]{64}$" }, message: 'must match pattern "^[a-f0-9]{64}$"' }];
                      return false;
                    }
                  } else {
                    validate10.errors = [{ instancePath: instancePath + "/contextDigest", schemaPath: "#/properties/contextDigest/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                    return false;
                  }
                }
                var valid0 = _errs6 === errors;
              } else {
                var valid0 = true;
              }
              if (valid0) {
                if (data.disclosureId !== void 0) {
                  let data3 = data.disclosureId;
                  const _errs8 = errors;
                  if (errors === _errs8) {
                    if (typeof data3 === "string") {
                      if (func3(data3) > 80) {
                        validate10.errors = [{ instancePath: instancePath + "/disclosureId", schemaPath: "#/properties/disclosureId/maxLength", keyword: "maxLength", params: { limit: 80 }, message: "must NOT have more than 80 characters" }];
                        return false;
                      } else {
                        if (func3(data3) < 8) {
                          validate10.errors = [{ instancePath: instancePath + "/disclosureId", schemaPath: "#/properties/disclosureId/minLength", keyword: "minLength", params: { limit: 8 }, message: "must NOT have fewer than 8 characters" }];
                          return false;
                        } else {
                          if (!pattern2.test(data3)) {
                            validate10.errors = [{ instancePath: instancePath + "/disclosureId", schemaPath: "#/properties/disclosureId/pattern", keyword: "pattern", params: { pattern: "^[A-Za-z0-9_-]+$" }, message: 'must match pattern "^[A-Za-z0-9_-]+$"' }];
                            return false;
                          }
                        }
                      }
                    } else {
                      validate10.errors = [{ instancePath: instancePath + "/disclosureId", schemaPath: "#/properties/disclosureId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                      return false;
                    }
                  }
                  var valid0 = _errs8 === errors;
                } else {
                  var valid0 = true;
                }
                if (valid0) {
                  if (data.language !== void 0) {
                    let data4 = data.language;
                    const _errs10 = errors;
                    if (typeof data4 !== "string") {
                      validate10.errors = [{ instancePath: instancePath + "/language", schemaPath: "#/properties/language/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                      return false;
                    }
                    if (!(data4 === "en" || data4 === "ar")) {
                      validate10.errors = [{ instancePath: instancePath + "/language", schemaPath: "#/properties/language/enum", keyword: "enum", params: { allowedValues: schema11.properties.language.enum }, message: "must be equal to one of the allowed values" }];
                      return false;
                    }
                    var valid0 = _errs10 === errors;
                  } else {
                    var valid0 = true;
                  }
                  if (valid0) {
                    if (data.message !== void 0) {
                      let data5 = data.message;
                      const _errs12 = errors;
                      if (errors === _errs12) {
                        if (typeof data5 === "string") {
                          if (func3(data5) > 1600) {
                            validate10.errors = [{ instancePath: instancePath + "/message", schemaPath: "#/properties/message/maxLength", keyword: "maxLength", params: { limit: 1600 }, message: "must NOT have more than 1600 characters" }];
                            return false;
                          } else {
                            if (func3(data5) < 1) {
                              validate10.errors = [{ instancePath: instancePath + "/message", schemaPath: "#/properties/message/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                              return false;
                            }
                          }
                        } else {
                          validate10.errors = [{ instancePath: instancePath + "/message", schemaPath: "#/properties/message/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                          return false;
                        }
                      }
                      var valid0 = _errs12 === errors;
                    } else {
                      var valid0 = true;
                    }
                    if (valid0) {
                      if (data.allowedTools !== void 0) {
                        let data6 = data.allowedTools;
                        const _errs14 = errors;
                        if (errors === _errs14) {
                          if (Array.isArray(data6)) {
                            if (data6.length > 6) {
                              validate10.errors = [{ instancePath: instancePath + "/allowedTools", schemaPath: "#/properties/allowedTools/maxItems", keyword: "maxItems", params: { limit: 6 }, message: "must NOT have more than 6 items" }];
                              return false;
                            } else {
                              if (data6.length < 1) {
                                validate10.errors = [{ instancePath: instancePath + "/allowedTools", schemaPath: "#/properties/allowedTools/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" }];
                                return false;
                              } else {
                                var valid1 = true;
                                const len0 = data6.length;
                                for (let i0 = 0; i0 < len0; i0++) {
                                  let data7 = data6[i0];
                                  const _errs16 = errors;
                                  if (typeof data7 !== "string") {
                                    validate10.errors = [{ instancePath: instancePath + "/allowedTools/" + i0, schemaPath: "#/properties/allowedTools/items/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                    return false;
                                  }
                                  if (!(data7 === "clarify" || data7 === "find_clinics" || data7 === "find_slots" || data7 === "prepare_booking" || data7 === "read_schedule" || data7 === "answer_product_question")) {
                                    validate10.errors = [{ instancePath: instancePath + "/allowedTools/" + i0, schemaPath: "#/properties/allowedTools/items/enum", keyword: "enum", params: { allowedValues: schema11.properties.allowedTools.items.enum }, message: "must be equal to one of the allowed values" }];
                                    return false;
                                  }
                                  var valid1 = _errs16 === errors;
                                  if (!valid1) {
                                    break;
                                  }
                                }
                                if (valid1) {
                                  let i1 = data6.length;
                                  let j0;
                                  if (i1 > 1) {
                                    const indices0 = {};
                                    for (; i1--; ) {
                                      let item0 = data6[i1];
                                      if (typeof item0 !== "string") {
                                        continue;
                                      }
                                      if (typeof indices0[item0] == "number") {
                                        j0 = indices0[item0];
                                        validate10.errors = [{ instancePath: instancePath + "/allowedTools", schemaPath: "#/properties/allowedTools/uniqueItems", keyword: "uniqueItems", params: { i: i1, j: j0 }, message: "must NOT have duplicate items (items ## " + j0 + " and " + i1 + " are identical)" }];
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
                            validate10.errors = [{ instancePath: instancePath + "/allowedTools", schemaPath: "#/properties/allowedTools/type", keyword: "type", params: { type: "array" }, message: "must be array" }];
                            return false;
                          }
                        }
                        var valid0 = _errs14 === errors;
                      } else {
                        var valid0 = true;
                      }
                      if (valid0) {
                        if (data.choices !== void 0) {
                          let data8 = data.choices;
                          const _errs18 = errors;
                          if (errors === _errs18) {
                            if (Array.isArray(data8)) {
                              if (data8.length > 20) {
                                validate10.errors = [{ instancePath: instancePath + "/choices", schemaPath: "#/properties/choices/maxItems", keyword: "maxItems", params: { limit: 20 }, message: "must NOT have more than 20 items" }];
                                return false;
                              } else {
                                var valid3 = true;
                                const len1 = data8.length;
                                for (let i2 = 0; i2 < len1; i2++) {
                                  let data9 = data8[i2];
                                  const _errs20 = errors;
                                  if (errors === _errs20) {
                                    if (data9 && typeof data9 == "object" && !Array.isArray(data9)) {
                                      let missing1;
                                      if (data9.ref === void 0 && (missing1 = "ref") || data9.kind === void 0 && (missing1 = "kind")) {
                                        validate10.errors = [{ instancePath: instancePath + "/choices/" + i2, schemaPath: "#/properties/choices/items/required", keyword: "required", params: { missingProperty: missing1 }, message: "must have required property '" + missing1 + "'" }];
                                        return false;
                                      } else {
                                        const _errs22 = errors;
                                        for (const key1 in data9) {
                                          if (!(key1 === "ref" || key1 === "kind")) {
                                            validate10.errors = [{ instancePath: instancePath + "/choices/" + i2, schemaPath: "#/properties/choices/items/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key1 }, message: "must NOT have additional properties" }];
                                            return false;
                                            break;
                                          }
                                        }
                                        if (_errs22 === errors) {
                                          if (data9.ref !== void 0) {
                                            let data10 = data9.ref;
                                            const _errs23 = errors;
                                            if (errors === _errs23) {
                                              if (typeof data10 === "string") {
                                                if (func3(data10) > 80) {
                                                  validate10.errors = [{ instancePath: instancePath + "/choices/" + i2 + "/ref", schemaPath: "#/properties/choices/items/properties/ref/maxLength", keyword: "maxLength", params: { limit: 80 }, message: "must NOT have more than 80 characters" }];
                                                  return false;
                                                } else {
                                                  if (func3(data10) < 8) {
                                                    validate10.errors = [{ instancePath: instancePath + "/choices/" + i2 + "/ref", schemaPath: "#/properties/choices/items/properties/ref/minLength", keyword: "minLength", params: { limit: 8 }, message: "must NOT have fewer than 8 characters" }];
                                                    return false;
                                                  } else {
                                                    if (!pattern2.test(data10)) {
                                                      validate10.errors = [{ instancePath: instancePath + "/choices/" + i2 + "/ref", schemaPath: "#/properties/choices/items/properties/ref/pattern", keyword: "pattern", params: { pattern: "^[A-Za-z0-9_-]+$" }, message: 'must match pattern "^[A-Za-z0-9_-]+$"' }];
                                                      return false;
                                                    }
                                                  }
                                                }
                                              } else {
                                                validate10.errors = [{ instancePath: instancePath + "/choices/" + i2 + "/ref", schemaPath: "#/properties/choices/items/properties/ref/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                return false;
                                              }
                                            }
                                            var valid4 = _errs23 === errors;
                                          } else {
                                            var valid4 = true;
                                          }
                                          if (valid4) {
                                            if (data9.kind !== void 0) {
                                              let data11 = data9.kind;
                                              const _errs25 = errors;
                                              if (typeof data11 !== "string") {
                                                validate10.errors = [{ instancePath: instancePath + "/choices/" + i2 + "/kind", schemaPath: "#/properties/choices/items/properties/kind/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                return false;
                                              }
                                              if (!(data11 === "clinic" || data11 === "slot" || data11 === "source")) {
                                                validate10.errors = [{ instancePath: instancePath + "/choices/" + i2 + "/kind", schemaPath: "#/properties/choices/items/properties/kind/enum", keyword: "enum", params: { allowedValues: schema11.properties.choices.items.properties.kind.enum }, message: "must be equal to one of the allowed values" }];
                                                return false;
                                              }
                                              var valid4 = _errs25 === errors;
                                            } else {
                                              var valid4 = true;
                                            }
                                          }
                                        }
                                      }
                                    } else {
                                      validate10.errors = [{ instancePath: instancePath + "/choices/" + i2, schemaPath: "#/properties/choices/items/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                      return false;
                                    }
                                  }
                                  var valid3 = _errs20 === errors;
                                  if (!valid3) {
                                    break;
                                  }
                                }
                              }
                            } else {
                              validate10.errors = [{ instancePath: instancePath + "/choices", schemaPath: "#/properties/choices/type", keyword: "type", params: { type: "array" }, message: "must be array" }];
                              return false;
                            }
                          }
                          var valid0 = _errs18 === errors;
                        } else {
                          var valid0 = true;
                        }
                        if (valid0) {
                          if (data.disclosureDigest !== void 0) {
                            let data12 = data.disclosureDigest;
                            const _errs27 = errors;
                            if (errors === _errs27) {
                              if (typeof data12 === "string") {
                                if (!pattern1.test(data12)) {
                                  validate10.errors = [{ instancePath: instancePath + "/disclosureDigest", schemaPath: "#/properties/disclosureDigest/pattern", keyword: "pattern", params: { pattern: "^[a-f0-9]{64}$" }, message: 'must match pattern "^[a-f0-9]{64}$"' }];
                                  return false;
                                }
                              } else {
                                validate10.errors = [{ instancePath: instancePath + "/disclosureDigest", schemaPath: "#/properties/disclosureDigest/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                return false;
                              }
                            }
                            var valid0 = _errs27 === errors;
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
    } else {
      validate10.errors = [{ instancePath, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
      return false;
    }
  }
  validate10.errors = vErrors;
  return errors === 0;
}
export {
  ai_bridge_request_default as default,
  validate
};
