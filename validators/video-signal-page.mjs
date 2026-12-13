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

// video-signal-page.mjs
var validate = validate10;
var video_signal_page_default = validate10;
var schema11 = { "type": "object", "additionalProperties": false, "required": ["signals", "nextAfter", "generatedAt"], "properties": { "signals": { "type": "array", "maxItems": 50, "items": { "type": "object", "additionalProperties": false, "required": ["id", "clientId", "epoch", "kind", "payload"], "properties": { "id": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "clientId": { "type": "string", "pattern": "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, "epoch": { "type": "string", "pattern": "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, "kind": { "type": "string", "enum": ["offer", "answer", "ice"] }, "payload": { "type": "string", "minLength": 1, "maxLength": 65536 } } } }, "nextAfter": { "type": "integer", "format": "int64", "minimum": 0, "maximum": 9007199254740991 }, "generatedAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 } } };
var pattern0 = new RegExp("^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$", "u");
var func2 = require_ucs2length().default;
function validate10(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) {
  let vErrors = null;
  let errors = 0;
  if (errors === 0) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
      let missing0;
      if (data.signals === void 0 && (missing0 = "signals") || data.nextAfter === void 0 && (missing0 = "nextAfter") || data.generatedAt === void 0 && (missing0 = "generatedAt")) {
        validate10.errors = [{ instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: missing0 }, message: "must have required property '" + missing0 + "'" }];
        return false;
      } else {
        const _errs1 = errors;
        for (const key0 in data) {
          if (!(key0 === "signals" || key0 === "nextAfter" || key0 === "generatedAt")) {
            validate10.errors = [{ instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" }];
            return false;
            break;
          }
        }
        if (_errs1 === errors) {
          if (data.signals !== void 0) {
            let data0 = data.signals;
            const _errs2 = errors;
            if (errors === _errs2) {
              if (Array.isArray(data0)) {
                if (data0.length > 50) {
                  validate10.errors = [{ instancePath: instancePath + "/signals", schemaPath: "#/properties/signals/maxItems", keyword: "maxItems", params: { limit: 50 }, message: "must NOT have more than 50 items" }];
                  return false;
                } else {
                  var valid1 = true;
                  const len0 = data0.length;
                  for (let i0 = 0; i0 < len0; i0++) {
                    let data1 = data0[i0];
                    const _errs4 = errors;
                    if (errors === _errs4) {
                      if (data1 && typeof data1 == "object" && !Array.isArray(data1)) {
                        let missing1;
                        if (data1.id === void 0 && (missing1 = "id") || data1.clientId === void 0 && (missing1 = "clientId") || data1.epoch === void 0 && (missing1 = "epoch") || data1.kind === void 0 && (missing1 = "kind") || data1.payload === void 0 && (missing1 = "payload")) {
                          validate10.errors = [{ instancePath: instancePath + "/signals/" + i0, schemaPath: "#/properties/signals/items/required", keyword: "required", params: { missingProperty: missing1 }, message: "must have required property '" + missing1 + "'" }];
                          return false;
                        } else {
                          const _errs6 = errors;
                          for (const key1 in data1) {
                            if (!(key1 === "id" || key1 === "clientId" || key1 === "epoch" || key1 === "kind" || key1 === "payload")) {
                              validate10.errors = [{ instancePath: instancePath + "/signals/" + i0, schemaPath: "#/properties/signals/items/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key1 }, message: "must NOT have additional properties" }];
                              return false;
                              break;
                            }
                          }
                          if (_errs6 === errors) {
                            if (data1.id !== void 0) {
                              let data2 = data1.id;
                              const _errs7 = errors;
                              if (!(typeof data2 == "number" && (!(data2 % 1) && !isNaN(data2)) && isFinite(data2))) {
                                validate10.errors = [{ instancePath: instancePath + "/signals/" + i0 + "/id", schemaPath: "#/properties/signals/items/properties/id/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                return false;
                              }
                              if (errors === _errs7) {
                                if (typeof data2 == "number" && isFinite(data2)) {
                                  if (data2 > 9007199254740991 || isNaN(data2)) {
                                    validate10.errors = [{ instancePath: instancePath + "/signals/" + i0 + "/id", schemaPath: "#/properties/signals/items/properties/id/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                    return false;
                                  } else {
                                    if (data2 < 1 || isNaN(data2)) {
                                      validate10.errors = [{ instancePath: instancePath + "/signals/" + i0 + "/id", schemaPath: "#/properties/signals/items/properties/id/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                      return false;
                                    }
                                  }
                                }
                              }
                              var valid2 = _errs7 === errors;
                            } else {
                              var valid2 = true;
                            }
                            if (valid2) {
                              if (data1.clientId !== void 0) {
                                let data3 = data1.clientId;
                                const _errs9 = errors;
                                if (errors === _errs9) {
                                  if (typeof data3 === "string") {
                                    if (!pattern0.test(data3)) {
                                      validate10.errors = [{ instancePath: instancePath + "/signals/" + i0 + "/clientId", schemaPath: "#/properties/signals/items/properties/clientId/pattern", keyword: "pattern", params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, message: 'must match pattern "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$"' }];
                                      return false;
                                    }
                                  } else {
                                    validate10.errors = [{ instancePath: instancePath + "/signals/" + i0 + "/clientId", schemaPath: "#/properties/signals/items/properties/clientId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                    return false;
                                  }
                                }
                                var valid2 = _errs9 === errors;
                              } else {
                                var valid2 = true;
                              }
                              if (valid2) {
                                if (data1.epoch !== void 0) {
                                  let data4 = data1.epoch;
                                  const _errs11 = errors;
                                  if (errors === _errs11) {
                                    if (typeof data4 === "string") {
                                      if (!pattern0.test(data4)) {
                                        validate10.errors = [{ instancePath: instancePath + "/signals/" + i0 + "/epoch", schemaPath: "#/properties/signals/items/properties/epoch/pattern", keyword: "pattern", params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, message: 'must match pattern "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$"' }];
                                        return false;
                                      }
                                    } else {
                                      validate10.errors = [{ instancePath: instancePath + "/signals/" + i0 + "/epoch", schemaPath: "#/properties/signals/items/properties/epoch/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                      return false;
                                    }
                                  }
                                  var valid2 = _errs11 === errors;
                                } else {
                                  var valid2 = true;
                                }
                                if (valid2) {
                                  if (data1.kind !== void 0) {
                                    let data5 = data1.kind;
                                    const _errs13 = errors;
                                    if (typeof data5 !== "string") {
                                      validate10.errors = [{ instancePath: instancePath + "/signals/" + i0 + "/kind", schemaPath: "#/properties/signals/items/properties/kind/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                      return false;
                                    }
                                    if (!(data5 === "offer" || data5 === "answer" || data5 === "ice")) {
                                      validate10.errors = [{ instancePath: instancePath + "/signals/" + i0 + "/kind", schemaPath: "#/properties/signals/items/properties/kind/enum", keyword: "enum", params: { allowedValues: schema11.properties.signals.items.properties.kind.enum }, message: "must be equal to one of the allowed values" }];
                                      return false;
                                    }
                                    var valid2 = _errs13 === errors;
                                  } else {
                                    var valid2 = true;
                                  }
                                  if (valid2) {
                                    if (data1.payload !== void 0) {
                                      let data6 = data1.payload;
                                      const _errs15 = errors;
                                      if (errors === _errs15) {
                                        if (typeof data6 === "string") {
                                          if (func2(data6) > 65536) {
                                            validate10.errors = [{ instancePath: instancePath + "/signals/" + i0 + "/payload", schemaPath: "#/properties/signals/items/properties/payload/maxLength", keyword: "maxLength", params: { limit: 65536 }, message: "must NOT have more than 65536 characters" }];
                                            return false;
                                          } else {
                                            if (func2(data6) < 1) {
                                              validate10.errors = [{ instancePath: instancePath + "/signals/" + i0 + "/payload", schemaPath: "#/properties/signals/items/properties/payload/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                              return false;
                                            }
                                          }
                                        } else {
                                          validate10.errors = [{ instancePath: instancePath + "/signals/" + i0 + "/payload", schemaPath: "#/properties/signals/items/properties/payload/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                          return false;
                                        }
                                      }
                                      var valid2 = _errs15 === errors;
                                    } else {
                                      var valid2 = true;
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      } else {
                        validate10.errors = [{ instancePath: instancePath + "/signals/" + i0, schemaPath: "#/properties/signals/items/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                        return false;
                      }
                    }
                    var valid1 = _errs4 === errors;
                    if (!valid1) {
                      break;
                    }
                  }
                }
              } else {
                validate10.errors = [{ instancePath: instancePath + "/signals", schemaPath: "#/properties/signals/type", keyword: "type", params: { type: "array" }, message: "must be array" }];
                return false;
              }
            }
            var valid0 = _errs2 === errors;
          } else {
            var valid0 = true;
          }
          if (valid0) {
            if (data.nextAfter !== void 0) {
              let data7 = data.nextAfter;
              const _errs17 = errors;
              if (!(typeof data7 == "number" && (!(data7 % 1) && !isNaN(data7)) && isFinite(data7))) {
                validate10.errors = [{ instancePath: instancePath + "/nextAfter", schemaPath: "#/properties/nextAfter/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                return false;
              }
              if (errors === _errs17) {
                if (typeof data7 == "number" && isFinite(data7)) {
                  if (data7 > 9007199254740991 || isNaN(data7)) {
                    validate10.errors = [{ instancePath: instancePath + "/nextAfter", schemaPath: "#/properties/nextAfter/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                    return false;
                  } else {
                    if (data7 < 0 || isNaN(data7)) {
                      validate10.errors = [{ instancePath: instancePath + "/nextAfter", schemaPath: "#/properties/nextAfter/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" }];
                      return false;
                    }
                  }
                }
              }
              var valid0 = _errs17 === errors;
            } else {
              var valid0 = true;
            }
            if (valid0) {
              if (data.generatedAt !== void 0) {
                let data8 = data.generatedAt;
                const _errs19 = errors;
                if (!(typeof data8 == "number" && (!(data8 % 1) && !isNaN(data8)) && isFinite(data8))) {
                  validate10.errors = [{ instancePath: instancePath + "/generatedAt", schemaPath: "#/properties/generatedAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                  return false;
                }
                if (errors === _errs19) {
                  if (typeof data8 == "number" && isFinite(data8)) {
                    if (data8 > 9007199254740991 || isNaN(data8)) {
                      validate10.errors = [{ instancePath: instancePath + "/generatedAt", schemaPath: "#/properties/generatedAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                      return false;
                    } else {
                      if (data8 < 1 || isNaN(data8)) {
                        validate10.errors = [{ instancePath: instancePath + "/generatedAt", schemaPath: "#/properties/generatedAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                        return false;
                      }
                    }
                  }
                }
                var valid0 = _errs19 === errors;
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
  video_signal_page_default as default,
  validate
};
