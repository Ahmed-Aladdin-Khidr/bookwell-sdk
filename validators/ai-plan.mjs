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

// ai-plan.mjs
var validate = validate10;
var ai_plan_default = validate10;
var schema11 = { "type": "object", "additionalProperties": false, "description": "Single proposal; generated runtime validator additionally enforces x-tool-arguments. No execution authority.", "required": ["version", "requestId", "contextDigest", "tool", "arguments"], "properties": { "version": { "type": "integer", "enum": [1] }, "requestId": { "type": "string", "pattern": "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, "contextDigest": { "type": "string", "pattern": "^[a-f0-9]{64}$" }, "tool": { "type": "string", "enum": ["clarify", "find_clinics", "find_slots", "prepare_booking", "read_schedule", "answer_product_question"] }, "arguments": { "type": "object", "additionalProperties": false, "properties": { "field": { "type": "string", "enum": ["clinic", "service", "time"] }, "clinicRef": { "type": "string", "minLength": 8, "maxLength": 80, "pattern": "^[A-Za-z0-9_-]+$" }, "slotRef": { "type": "string", "minLength": 8, "maxLength": 80, "pattern": "^[A-Za-z0-9_-]+$" }, "day": { "type": "string", "pattern": "^[0-9]{4}-[0-9]{2}-[0-9]{2}$" }, "sourceRef": { "type": "string", "minLength": 8, "maxLength": 80, "pattern": "^[A-Za-z0-9_-]+$" } } } }, "allOf": [{ "oneOf": [{ "type": "object", "required": ["tool", "arguments"], "properties": { "tool": { "type": "string", "enum": ["clarify"] }, "arguments": { "type": "object", "additionalProperties": false, "properties": { "field": { "type": "string", "enum": ["clinic", "service", "time"] } }, "required": ["field"] } } }, { "type": "object", "required": ["tool", "arguments"], "properties": { "tool": { "type": "string", "enum": ["find_clinics"] }, "arguments": { "type": "object", "additionalProperties": false, "properties": {} } } }, { "type": "object", "required": ["tool", "arguments"], "properties": { "tool": { "type": "string", "enum": ["find_slots"] }, "arguments": { "type": "object", "additionalProperties": false, "properties": { "clinicRef": { "type": "string", "minLength": 8, "maxLength": 80, "pattern": "^[A-Za-z0-9_-]+$" } }, "required": ["clinicRef"] } } }, { "type": "object", "required": ["tool", "arguments"], "properties": { "tool": { "type": "string", "enum": ["prepare_booking"] }, "arguments": { "type": "object", "additionalProperties": false, "properties": { "slotRef": { "type": "string", "minLength": 8, "maxLength": 80, "pattern": "^[A-Za-z0-9_-]+$" } }, "required": ["slotRef"] } } }, { "type": "object", "required": ["tool", "arguments"], "properties": { "tool": { "type": "string", "enum": ["read_schedule"] }, "arguments": { "type": "object", "additionalProperties": false, "properties": { "clinicRef": { "type": "string", "minLength": 8, "maxLength": 80, "pattern": "^[A-Za-z0-9_-]+$" }, "day": { "type": "string", "pattern": "^[0-9]{4}-[0-9]{2}-[0-9]{2}$" } }, "required": ["clinicRef", "day"] } } }, { "type": "object", "required": ["tool", "arguments"], "properties": { "tool": { "type": "string", "enum": ["answer_product_question"] }, "arguments": { "type": "object", "additionalProperties": false, "properties": { "sourceRef": { "type": "string", "minLength": 8, "maxLength": 80, "pattern": "^[A-Za-z0-9_-]+$" } }, "required": ["sourceRef"] } } }] }] };
var func2 = require_ucs2length().default;
var pattern0 = new RegExp("^[A-Za-z0-9_-]+$", "u");
var pattern3 = new RegExp("^[0-9]{4}-[0-9]{2}-[0-9]{2}$", "u");
var pattern5 = new RegExp("^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$", "u");
var pattern6 = new RegExp("^[a-f0-9]{64}$", "u");
function validate10(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) {
  let vErrors = null;
  let errors = 0;
  const _errs2 = errors;
  let valid1 = false;
  let passing0 = null;
  const _errs3 = errors;
  if (errors === _errs3) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
      let missing0;
      if (data.tool === void 0 && (missing0 = "tool") || data.arguments === void 0 && (missing0 = "arguments")) {
        const err0 = { instancePath, schemaPath: "#/allOf/0/oneOf/0/required", keyword: "required", params: { missingProperty: missing0 }, message: "must have required property '" + missing0 + "'" };
        if (vErrors === null) {
          vErrors = [err0];
        } else {
          vErrors.push(err0);
        }
        errors++;
      } else {
        if (data.tool !== void 0) {
          let data0 = data.tool;
          const _errs5 = errors;
          if (typeof data0 !== "string") {
            const err1 = { instancePath: instancePath + "/tool", schemaPath: "#/allOf/0/oneOf/0/properties/tool/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err1];
            } else {
              vErrors.push(err1);
            }
            errors++;
          }
          if (!(data0 === "clarify")) {
            const err2 = { instancePath: instancePath + "/tool", schemaPath: "#/allOf/0/oneOf/0/properties/tool/enum", keyword: "enum", params: { allowedValues: schema11.allOf[0].oneOf[0].properties.tool.enum }, message: "must be equal to one of the allowed values" };
            if (vErrors === null) {
              vErrors = [err2];
            } else {
              vErrors.push(err2);
            }
            errors++;
          }
          var valid2 = _errs5 === errors;
        } else {
          var valid2 = true;
        }
        if (valid2) {
          if (data.arguments !== void 0) {
            let data1 = data.arguments;
            const _errs7 = errors;
            if (errors === _errs7) {
              if (data1 && typeof data1 == "object" && !Array.isArray(data1)) {
                let missing1;
                if (data1.field === void 0 && (missing1 = "field")) {
                  const err3 = { instancePath: instancePath + "/arguments", schemaPath: "#/allOf/0/oneOf/0/properties/arguments/required", keyword: "required", params: { missingProperty: missing1 }, message: "must have required property '" + missing1 + "'" };
                  if (vErrors === null) {
                    vErrors = [err3];
                  } else {
                    vErrors.push(err3);
                  }
                  errors++;
                } else {
                  const _errs9 = errors;
                  for (const key0 in data1) {
                    if (!(key0 === "field")) {
                      const err4 = { instancePath: instancePath + "/arguments", schemaPath: "#/allOf/0/oneOf/0/properties/arguments/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" };
                      if (vErrors === null) {
                        vErrors = [err4];
                      } else {
                        vErrors.push(err4);
                      }
                      errors++;
                      break;
                    }
                  }
                  if (_errs9 === errors) {
                    if (data1.field !== void 0) {
                      let data2 = data1.field;
                      if (typeof data2 !== "string") {
                        const err5 = { instancePath: instancePath + "/arguments/field", schemaPath: "#/allOf/0/oneOf/0/properties/arguments/properties/field/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                        if (vErrors === null) {
                          vErrors = [err5];
                        } else {
                          vErrors.push(err5);
                        }
                        errors++;
                      }
                      if (!(data2 === "clinic" || data2 === "service" || data2 === "time")) {
                        const err6 = { instancePath: instancePath + "/arguments/field", schemaPath: "#/allOf/0/oneOf/0/properties/arguments/properties/field/enum", keyword: "enum", params: { allowedValues: schema11.allOf[0].oneOf[0].properties.arguments.properties.field.enum }, message: "must be equal to one of the allowed values" };
                        if (vErrors === null) {
                          vErrors = [err6];
                        } else {
                          vErrors.push(err6);
                        }
                        errors++;
                      }
                    }
                  }
                }
              } else {
                const err7 = { instancePath: instancePath + "/arguments", schemaPath: "#/allOf/0/oneOf/0/properties/arguments/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                if (vErrors === null) {
                  vErrors = [err7];
                } else {
                  vErrors.push(err7);
                }
                errors++;
              }
            }
            var valid2 = _errs7 === errors;
          } else {
            var valid2 = true;
          }
        }
      }
    } else {
      const err8 = { instancePath, schemaPath: "#/allOf/0/oneOf/0/type", keyword: "type", params: { type: "object" }, message: "must be object" };
      if (vErrors === null) {
        vErrors = [err8];
      } else {
        vErrors.push(err8);
      }
      errors++;
    }
  }
  var _valid0 = _errs3 === errors;
  if (_valid0) {
    valid1 = true;
    passing0 = 0;
  }
  const _errs12 = errors;
  if (errors === _errs12) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
      let missing2;
      if (data.tool === void 0 && (missing2 = "tool") || data.arguments === void 0 && (missing2 = "arguments")) {
        const err9 = { instancePath, schemaPath: "#/allOf/0/oneOf/1/required", keyword: "required", params: { missingProperty: missing2 }, message: "must have required property '" + missing2 + "'" };
        if (vErrors === null) {
          vErrors = [err9];
        } else {
          vErrors.push(err9);
        }
        errors++;
      } else {
        if (data.tool !== void 0) {
          let data3 = data.tool;
          const _errs14 = errors;
          if (typeof data3 !== "string") {
            const err10 = { instancePath: instancePath + "/tool", schemaPath: "#/allOf/0/oneOf/1/properties/tool/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err10];
            } else {
              vErrors.push(err10);
            }
            errors++;
          }
          if (!(data3 === "find_clinics")) {
            const err11 = { instancePath: instancePath + "/tool", schemaPath: "#/allOf/0/oneOf/1/properties/tool/enum", keyword: "enum", params: { allowedValues: schema11.allOf[0].oneOf[1].properties.tool.enum }, message: "must be equal to one of the allowed values" };
            if (vErrors === null) {
              vErrors = [err11];
            } else {
              vErrors.push(err11);
            }
            errors++;
          }
          var valid4 = _errs14 === errors;
        } else {
          var valid4 = true;
        }
        if (valid4) {
          if (data.arguments !== void 0) {
            let data4 = data.arguments;
            const _errs16 = errors;
            if (errors === _errs16) {
              if (data4 && typeof data4 == "object" && !Array.isArray(data4)) {
                for (const key1 in data4) {
                  const err12 = { instancePath: instancePath + "/arguments", schemaPath: "#/allOf/0/oneOf/1/properties/arguments/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key1 }, message: "must NOT have additional properties" };
                  if (vErrors === null) {
                    vErrors = [err12];
                  } else {
                    vErrors.push(err12);
                  }
                  errors++;
                  break;
                }
              } else {
                const err13 = { instancePath: instancePath + "/arguments", schemaPath: "#/allOf/0/oneOf/1/properties/arguments/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                if (vErrors === null) {
                  vErrors = [err13];
                } else {
                  vErrors.push(err13);
                }
                errors++;
              }
            }
            var valid4 = _errs16 === errors;
          } else {
            var valid4 = true;
          }
        }
      }
    } else {
      const err14 = { instancePath, schemaPath: "#/allOf/0/oneOf/1/type", keyword: "type", params: { type: "object" }, message: "must be object" };
      if (vErrors === null) {
        vErrors = [err14];
      } else {
        vErrors.push(err14);
      }
      errors++;
    }
  }
  var _valid0 = _errs12 === errors;
  if (_valid0 && valid1) {
    valid1 = false;
    passing0 = [passing0, 1];
  } else {
    if (_valid0) {
      valid1 = true;
      passing0 = 1;
    }
    const _errs19 = errors;
    if (errors === _errs19) {
      if (data && typeof data == "object" && !Array.isArray(data)) {
        let missing3;
        if (data.tool === void 0 && (missing3 = "tool") || data.arguments === void 0 && (missing3 = "arguments")) {
          const err15 = { instancePath, schemaPath: "#/allOf/0/oneOf/2/required", keyword: "required", params: { missingProperty: missing3 }, message: "must have required property '" + missing3 + "'" };
          if (vErrors === null) {
            vErrors = [err15];
          } else {
            vErrors.push(err15);
          }
          errors++;
        } else {
          if (data.tool !== void 0) {
            let data5 = data.tool;
            const _errs21 = errors;
            if (typeof data5 !== "string") {
              const err16 = { instancePath: instancePath + "/tool", schemaPath: "#/allOf/0/oneOf/2/properties/tool/type", keyword: "type", params: { type: "string" }, message: "must be string" };
              if (vErrors === null) {
                vErrors = [err16];
              } else {
                vErrors.push(err16);
              }
              errors++;
            }
            if (!(data5 === "find_slots")) {
              const err17 = { instancePath: instancePath + "/tool", schemaPath: "#/allOf/0/oneOf/2/properties/tool/enum", keyword: "enum", params: { allowedValues: schema11.allOf[0].oneOf[2].properties.tool.enum }, message: "must be equal to one of the allowed values" };
              if (vErrors === null) {
                vErrors = [err17];
              } else {
                vErrors.push(err17);
              }
              errors++;
            }
            var valid5 = _errs21 === errors;
          } else {
            var valid5 = true;
          }
          if (valid5) {
            if (data.arguments !== void 0) {
              let data6 = data.arguments;
              const _errs23 = errors;
              if (errors === _errs23) {
                if (data6 && typeof data6 == "object" && !Array.isArray(data6)) {
                  let missing4;
                  if (data6.clinicRef === void 0 && (missing4 = "clinicRef")) {
                    const err18 = { instancePath: instancePath + "/arguments", schemaPath: "#/allOf/0/oneOf/2/properties/arguments/required", keyword: "required", params: { missingProperty: missing4 }, message: "must have required property '" + missing4 + "'" };
                    if (vErrors === null) {
                      vErrors = [err18];
                    } else {
                      vErrors.push(err18);
                    }
                    errors++;
                  } else {
                    const _errs25 = errors;
                    for (const key2 in data6) {
                      if (!(key2 === "clinicRef")) {
                        const err19 = { instancePath: instancePath + "/arguments", schemaPath: "#/allOf/0/oneOf/2/properties/arguments/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key2 }, message: "must NOT have additional properties" };
                        if (vErrors === null) {
                          vErrors = [err19];
                        } else {
                          vErrors.push(err19);
                        }
                        errors++;
                        break;
                      }
                    }
                    if (_errs25 === errors) {
                      if (data6.clinicRef !== void 0) {
                        let data7 = data6.clinicRef;
                        const _errs26 = errors;
                        if (errors === _errs26) {
                          if (typeof data7 === "string") {
                            if (func2(data7) > 80) {
                              const err20 = { instancePath: instancePath + "/arguments/clinicRef", schemaPath: "#/allOf/0/oneOf/2/properties/arguments/properties/clinicRef/maxLength", keyword: "maxLength", params: { limit: 80 }, message: "must NOT have more than 80 characters" };
                              if (vErrors === null) {
                                vErrors = [err20];
                              } else {
                                vErrors.push(err20);
                              }
                              errors++;
                            } else {
                              if (func2(data7) < 8) {
                                const err21 = { instancePath: instancePath + "/arguments/clinicRef", schemaPath: "#/allOf/0/oneOf/2/properties/arguments/properties/clinicRef/minLength", keyword: "minLength", params: { limit: 8 }, message: "must NOT have fewer than 8 characters" };
                                if (vErrors === null) {
                                  vErrors = [err21];
                                } else {
                                  vErrors.push(err21);
                                }
                                errors++;
                              } else {
                                if (!pattern0.test(data7)) {
                                  const err22 = { instancePath: instancePath + "/arguments/clinicRef", schemaPath: "#/allOf/0/oneOf/2/properties/arguments/properties/clinicRef/pattern", keyword: "pattern", params: { pattern: "^[A-Za-z0-9_-]+$" }, message: 'must match pattern "^[A-Za-z0-9_-]+$"' };
                                  if (vErrors === null) {
                                    vErrors = [err22];
                                  } else {
                                    vErrors.push(err22);
                                  }
                                  errors++;
                                }
                              }
                            }
                          } else {
                            const err23 = { instancePath: instancePath + "/arguments/clinicRef", schemaPath: "#/allOf/0/oneOf/2/properties/arguments/properties/clinicRef/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                            if (vErrors === null) {
                              vErrors = [err23];
                            } else {
                              vErrors.push(err23);
                            }
                            errors++;
                          }
                        }
                      }
                    }
                  }
                } else {
                  const err24 = { instancePath: instancePath + "/arguments", schemaPath: "#/allOf/0/oneOf/2/properties/arguments/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                  if (vErrors === null) {
                    vErrors = [err24];
                  } else {
                    vErrors.push(err24);
                  }
                  errors++;
                }
              }
              var valid5 = _errs23 === errors;
            } else {
              var valid5 = true;
            }
          }
        }
      } else {
        const err25 = { instancePath, schemaPath: "#/allOf/0/oneOf/2/type", keyword: "type", params: { type: "object" }, message: "must be object" };
        if (vErrors === null) {
          vErrors = [err25];
        } else {
          vErrors.push(err25);
        }
        errors++;
      }
    }
    var _valid0 = _errs19 === errors;
    if (_valid0 && valid1) {
      valid1 = false;
      passing0 = [passing0, 2];
    } else {
      if (_valid0) {
        valid1 = true;
        passing0 = 2;
      }
      const _errs28 = errors;
      if (errors === _errs28) {
        if (data && typeof data == "object" && !Array.isArray(data)) {
          let missing5;
          if (data.tool === void 0 && (missing5 = "tool") || data.arguments === void 0 && (missing5 = "arguments")) {
            const err26 = { instancePath, schemaPath: "#/allOf/0/oneOf/3/required", keyword: "required", params: { missingProperty: missing5 }, message: "must have required property '" + missing5 + "'" };
            if (vErrors === null) {
              vErrors = [err26];
            } else {
              vErrors.push(err26);
            }
            errors++;
          } else {
            if (data.tool !== void 0) {
              let data8 = data.tool;
              const _errs30 = errors;
              if (typeof data8 !== "string") {
                const err27 = { instancePath: instancePath + "/tool", schemaPath: "#/allOf/0/oneOf/3/properties/tool/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err27];
                } else {
                  vErrors.push(err27);
                }
                errors++;
              }
              if (!(data8 === "prepare_booking")) {
                const err28 = { instancePath: instancePath + "/tool", schemaPath: "#/allOf/0/oneOf/3/properties/tool/enum", keyword: "enum", params: { allowedValues: schema11.allOf[0].oneOf[3].properties.tool.enum }, message: "must be equal to one of the allowed values" };
                if (vErrors === null) {
                  vErrors = [err28];
                } else {
                  vErrors.push(err28);
                }
                errors++;
              }
              var valid7 = _errs30 === errors;
            } else {
              var valid7 = true;
            }
            if (valid7) {
              if (data.arguments !== void 0) {
                let data9 = data.arguments;
                const _errs32 = errors;
                if (errors === _errs32) {
                  if (data9 && typeof data9 == "object" && !Array.isArray(data9)) {
                    let missing6;
                    if (data9.slotRef === void 0 && (missing6 = "slotRef")) {
                      const err29 = { instancePath: instancePath + "/arguments", schemaPath: "#/allOf/0/oneOf/3/properties/arguments/required", keyword: "required", params: { missingProperty: missing6 }, message: "must have required property '" + missing6 + "'" };
                      if (vErrors === null) {
                        vErrors = [err29];
                      } else {
                        vErrors.push(err29);
                      }
                      errors++;
                    } else {
                      const _errs34 = errors;
                      for (const key3 in data9) {
                        if (!(key3 === "slotRef")) {
                          const err30 = { instancePath: instancePath + "/arguments", schemaPath: "#/allOf/0/oneOf/3/properties/arguments/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key3 }, message: "must NOT have additional properties" };
                          if (vErrors === null) {
                            vErrors = [err30];
                          } else {
                            vErrors.push(err30);
                          }
                          errors++;
                          break;
                        }
                      }
                      if (_errs34 === errors) {
                        if (data9.slotRef !== void 0) {
                          let data10 = data9.slotRef;
                          const _errs35 = errors;
                          if (errors === _errs35) {
                            if (typeof data10 === "string") {
                              if (func2(data10) > 80) {
                                const err31 = { instancePath: instancePath + "/arguments/slotRef", schemaPath: "#/allOf/0/oneOf/3/properties/arguments/properties/slotRef/maxLength", keyword: "maxLength", params: { limit: 80 }, message: "must NOT have more than 80 characters" };
                                if (vErrors === null) {
                                  vErrors = [err31];
                                } else {
                                  vErrors.push(err31);
                                }
                                errors++;
                              } else {
                                if (func2(data10) < 8) {
                                  const err32 = { instancePath: instancePath + "/arguments/slotRef", schemaPath: "#/allOf/0/oneOf/3/properties/arguments/properties/slotRef/minLength", keyword: "minLength", params: { limit: 8 }, message: "must NOT have fewer than 8 characters" };
                                  if (vErrors === null) {
                                    vErrors = [err32];
                                  } else {
                                    vErrors.push(err32);
                                  }
                                  errors++;
                                } else {
                                  if (!pattern0.test(data10)) {
                                    const err33 = { instancePath: instancePath + "/arguments/slotRef", schemaPath: "#/allOf/0/oneOf/3/properties/arguments/properties/slotRef/pattern", keyword: "pattern", params: { pattern: "^[A-Za-z0-9_-]+$" }, message: 'must match pattern "^[A-Za-z0-9_-]+$"' };
                                    if (vErrors === null) {
                                      vErrors = [err33];
                                    } else {
                                      vErrors.push(err33);
                                    }
                                    errors++;
                                  }
                                }
                              }
                            } else {
                              const err34 = { instancePath: instancePath + "/arguments/slotRef", schemaPath: "#/allOf/0/oneOf/3/properties/arguments/properties/slotRef/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                              if (vErrors === null) {
                                vErrors = [err34];
                              } else {
                                vErrors.push(err34);
                              }
                              errors++;
                            }
                          }
                        }
                      }
                    }
                  } else {
                    const err35 = { instancePath: instancePath + "/arguments", schemaPath: "#/allOf/0/oneOf/3/properties/arguments/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                    if (vErrors === null) {
                      vErrors = [err35];
                    } else {
                      vErrors.push(err35);
                    }
                    errors++;
                  }
                }
                var valid7 = _errs32 === errors;
              } else {
                var valid7 = true;
              }
            }
          }
        } else {
          const err36 = { instancePath, schemaPath: "#/allOf/0/oneOf/3/type", keyword: "type", params: { type: "object" }, message: "must be object" };
          if (vErrors === null) {
            vErrors = [err36];
          } else {
            vErrors.push(err36);
          }
          errors++;
        }
      }
      var _valid0 = _errs28 === errors;
      if (_valid0 && valid1) {
        valid1 = false;
        passing0 = [passing0, 3];
      } else {
        if (_valid0) {
          valid1 = true;
          passing0 = 3;
        }
        const _errs37 = errors;
        if (errors === _errs37) {
          if (data && typeof data == "object" && !Array.isArray(data)) {
            let missing7;
            if (data.tool === void 0 && (missing7 = "tool") || data.arguments === void 0 && (missing7 = "arguments")) {
              const err37 = { instancePath, schemaPath: "#/allOf/0/oneOf/4/required", keyword: "required", params: { missingProperty: missing7 }, message: "must have required property '" + missing7 + "'" };
              if (vErrors === null) {
                vErrors = [err37];
              } else {
                vErrors.push(err37);
              }
              errors++;
            } else {
              if (data.tool !== void 0) {
                let data11 = data.tool;
                const _errs39 = errors;
                if (typeof data11 !== "string") {
                  const err38 = { instancePath: instancePath + "/tool", schemaPath: "#/allOf/0/oneOf/4/properties/tool/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                  if (vErrors === null) {
                    vErrors = [err38];
                  } else {
                    vErrors.push(err38);
                  }
                  errors++;
                }
                if (!(data11 === "read_schedule")) {
                  const err39 = { instancePath: instancePath + "/tool", schemaPath: "#/allOf/0/oneOf/4/properties/tool/enum", keyword: "enum", params: { allowedValues: schema11.allOf[0].oneOf[4].properties.tool.enum }, message: "must be equal to one of the allowed values" };
                  if (vErrors === null) {
                    vErrors = [err39];
                  } else {
                    vErrors.push(err39);
                  }
                  errors++;
                }
                var valid9 = _errs39 === errors;
              } else {
                var valid9 = true;
              }
              if (valid9) {
                if (data.arguments !== void 0) {
                  let data12 = data.arguments;
                  const _errs41 = errors;
                  if (errors === _errs41) {
                    if (data12 && typeof data12 == "object" && !Array.isArray(data12)) {
                      let missing8;
                      if (data12.clinicRef === void 0 && (missing8 = "clinicRef") || data12.day === void 0 && (missing8 = "day")) {
                        const err40 = { instancePath: instancePath + "/arguments", schemaPath: "#/allOf/0/oneOf/4/properties/arguments/required", keyword: "required", params: { missingProperty: missing8 }, message: "must have required property '" + missing8 + "'" };
                        if (vErrors === null) {
                          vErrors = [err40];
                        } else {
                          vErrors.push(err40);
                        }
                        errors++;
                      } else {
                        const _errs43 = errors;
                        for (const key4 in data12) {
                          if (!(key4 === "clinicRef" || key4 === "day")) {
                            const err41 = { instancePath: instancePath + "/arguments", schemaPath: "#/allOf/0/oneOf/4/properties/arguments/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key4 }, message: "must NOT have additional properties" };
                            if (vErrors === null) {
                              vErrors = [err41];
                            } else {
                              vErrors.push(err41);
                            }
                            errors++;
                            break;
                          }
                        }
                        if (_errs43 === errors) {
                          if (data12.clinicRef !== void 0) {
                            let data13 = data12.clinicRef;
                            const _errs44 = errors;
                            if (errors === _errs44) {
                              if (typeof data13 === "string") {
                                if (func2(data13) > 80) {
                                  const err42 = { instancePath: instancePath + "/arguments/clinicRef", schemaPath: "#/allOf/0/oneOf/4/properties/arguments/properties/clinicRef/maxLength", keyword: "maxLength", params: { limit: 80 }, message: "must NOT have more than 80 characters" };
                                  if (vErrors === null) {
                                    vErrors = [err42];
                                  } else {
                                    vErrors.push(err42);
                                  }
                                  errors++;
                                } else {
                                  if (func2(data13) < 8) {
                                    const err43 = { instancePath: instancePath + "/arguments/clinicRef", schemaPath: "#/allOf/0/oneOf/4/properties/arguments/properties/clinicRef/minLength", keyword: "minLength", params: { limit: 8 }, message: "must NOT have fewer than 8 characters" };
                                    if (vErrors === null) {
                                      vErrors = [err43];
                                    } else {
                                      vErrors.push(err43);
                                    }
                                    errors++;
                                  } else {
                                    if (!pattern0.test(data13)) {
                                      const err44 = { instancePath: instancePath + "/arguments/clinicRef", schemaPath: "#/allOf/0/oneOf/4/properties/arguments/properties/clinicRef/pattern", keyword: "pattern", params: { pattern: "^[A-Za-z0-9_-]+$" }, message: 'must match pattern "^[A-Za-z0-9_-]+$"' };
                                      if (vErrors === null) {
                                        vErrors = [err44];
                                      } else {
                                        vErrors.push(err44);
                                      }
                                      errors++;
                                    }
                                  }
                                }
                              } else {
                                const err45 = { instancePath: instancePath + "/arguments/clinicRef", schemaPath: "#/allOf/0/oneOf/4/properties/arguments/properties/clinicRef/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                                if (vErrors === null) {
                                  vErrors = [err45];
                                } else {
                                  vErrors.push(err45);
                                }
                                errors++;
                              }
                            }
                            var valid10 = _errs44 === errors;
                          } else {
                            var valid10 = true;
                          }
                          if (valid10) {
                            if (data12.day !== void 0) {
                              let data14 = data12.day;
                              const _errs46 = errors;
                              if (errors === _errs46) {
                                if (typeof data14 === "string") {
                                  if (!pattern3.test(data14)) {
                                    const err46 = { instancePath: instancePath + "/arguments/day", schemaPath: "#/allOf/0/oneOf/4/properties/arguments/properties/day/pattern", keyword: "pattern", params: { pattern: "^[0-9]{4}-[0-9]{2}-[0-9]{2}$" }, message: 'must match pattern "^[0-9]{4}-[0-9]{2}-[0-9]{2}$"' };
                                    if (vErrors === null) {
                                      vErrors = [err46];
                                    } else {
                                      vErrors.push(err46);
                                    }
                                    errors++;
                                  }
                                } else {
                                  const err47 = { instancePath: instancePath + "/arguments/day", schemaPath: "#/allOf/0/oneOf/4/properties/arguments/properties/day/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                                  if (vErrors === null) {
                                    vErrors = [err47];
                                  } else {
                                    vErrors.push(err47);
                                  }
                                  errors++;
                                }
                              }
                              var valid10 = _errs46 === errors;
                            } else {
                              var valid10 = true;
                            }
                          }
                        }
                      }
                    } else {
                      const err48 = { instancePath: instancePath + "/arguments", schemaPath: "#/allOf/0/oneOf/4/properties/arguments/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                      if (vErrors === null) {
                        vErrors = [err48];
                      } else {
                        vErrors.push(err48);
                      }
                      errors++;
                    }
                  }
                  var valid9 = _errs41 === errors;
                } else {
                  var valid9 = true;
                }
              }
            }
          } else {
            const err49 = { instancePath, schemaPath: "#/allOf/0/oneOf/4/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            if (vErrors === null) {
              vErrors = [err49];
            } else {
              vErrors.push(err49);
            }
            errors++;
          }
        }
        var _valid0 = _errs37 === errors;
        if (_valid0 && valid1) {
          valid1 = false;
          passing0 = [passing0, 4];
        } else {
          if (_valid0) {
            valid1 = true;
            passing0 = 4;
          }
          const _errs48 = errors;
          if (errors === _errs48) {
            if (data && typeof data == "object" && !Array.isArray(data)) {
              let missing9;
              if (data.tool === void 0 && (missing9 = "tool") || data.arguments === void 0 && (missing9 = "arguments")) {
                const err50 = { instancePath, schemaPath: "#/allOf/0/oneOf/5/required", keyword: "required", params: { missingProperty: missing9 }, message: "must have required property '" + missing9 + "'" };
                if (vErrors === null) {
                  vErrors = [err50];
                } else {
                  vErrors.push(err50);
                }
                errors++;
              } else {
                if (data.tool !== void 0) {
                  let data15 = data.tool;
                  const _errs50 = errors;
                  if (typeof data15 !== "string") {
                    const err51 = { instancePath: instancePath + "/tool", schemaPath: "#/allOf/0/oneOf/5/properties/tool/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    if (vErrors === null) {
                      vErrors = [err51];
                    } else {
                      vErrors.push(err51);
                    }
                    errors++;
                  }
                  if (!(data15 === "answer_product_question")) {
                    const err52 = { instancePath: instancePath + "/tool", schemaPath: "#/allOf/0/oneOf/5/properties/tool/enum", keyword: "enum", params: { allowedValues: schema11.allOf[0].oneOf[5].properties.tool.enum }, message: "must be equal to one of the allowed values" };
                    if (vErrors === null) {
                      vErrors = [err52];
                    } else {
                      vErrors.push(err52);
                    }
                    errors++;
                  }
                  var valid11 = _errs50 === errors;
                } else {
                  var valid11 = true;
                }
                if (valid11) {
                  if (data.arguments !== void 0) {
                    let data16 = data.arguments;
                    const _errs52 = errors;
                    if (errors === _errs52) {
                      if (data16 && typeof data16 == "object" && !Array.isArray(data16)) {
                        let missing10;
                        if (data16.sourceRef === void 0 && (missing10 = "sourceRef")) {
                          const err53 = { instancePath: instancePath + "/arguments", schemaPath: "#/allOf/0/oneOf/5/properties/arguments/required", keyword: "required", params: { missingProperty: missing10 }, message: "must have required property '" + missing10 + "'" };
                          if (vErrors === null) {
                            vErrors = [err53];
                          } else {
                            vErrors.push(err53);
                          }
                          errors++;
                        } else {
                          const _errs54 = errors;
                          for (const key5 in data16) {
                            if (!(key5 === "sourceRef")) {
                              const err54 = { instancePath: instancePath + "/arguments", schemaPath: "#/allOf/0/oneOf/5/properties/arguments/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key5 }, message: "must NOT have additional properties" };
                              if (vErrors === null) {
                                vErrors = [err54];
                              } else {
                                vErrors.push(err54);
                              }
                              errors++;
                              break;
                            }
                          }
                          if (_errs54 === errors) {
                            if (data16.sourceRef !== void 0) {
                              let data17 = data16.sourceRef;
                              const _errs55 = errors;
                              if (errors === _errs55) {
                                if (typeof data17 === "string") {
                                  if (func2(data17) > 80) {
                                    const err55 = { instancePath: instancePath + "/arguments/sourceRef", schemaPath: "#/allOf/0/oneOf/5/properties/arguments/properties/sourceRef/maxLength", keyword: "maxLength", params: { limit: 80 }, message: "must NOT have more than 80 characters" };
                                    if (vErrors === null) {
                                      vErrors = [err55];
                                    } else {
                                      vErrors.push(err55);
                                    }
                                    errors++;
                                  } else {
                                    if (func2(data17) < 8) {
                                      const err56 = { instancePath: instancePath + "/arguments/sourceRef", schemaPath: "#/allOf/0/oneOf/5/properties/arguments/properties/sourceRef/minLength", keyword: "minLength", params: { limit: 8 }, message: "must NOT have fewer than 8 characters" };
                                      if (vErrors === null) {
                                        vErrors = [err56];
                                      } else {
                                        vErrors.push(err56);
                                      }
                                      errors++;
                                    } else {
                                      if (!pattern0.test(data17)) {
                                        const err57 = { instancePath: instancePath + "/arguments/sourceRef", schemaPath: "#/allOf/0/oneOf/5/properties/arguments/properties/sourceRef/pattern", keyword: "pattern", params: { pattern: "^[A-Za-z0-9_-]+$" }, message: 'must match pattern "^[A-Za-z0-9_-]+$"' };
                                        if (vErrors === null) {
                                          vErrors = [err57];
                                        } else {
                                          vErrors.push(err57);
                                        }
                                        errors++;
                                      }
                                    }
                                  }
                                } else {
                                  const err58 = { instancePath: instancePath + "/arguments/sourceRef", schemaPath: "#/allOf/0/oneOf/5/properties/arguments/properties/sourceRef/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                                  if (vErrors === null) {
                                    vErrors = [err58];
                                  } else {
                                    vErrors.push(err58);
                                  }
                                  errors++;
                                }
                              }
                            }
                          }
                        }
                      } else {
                        const err59 = { instancePath: instancePath + "/arguments", schemaPath: "#/allOf/0/oneOf/5/properties/arguments/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                        if (vErrors === null) {
                          vErrors = [err59];
                        } else {
                          vErrors.push(err59);
                        }
                        errors++;
                      }
                    }
                    var valid11 = _errs52 === errors;
                  } else {
                    var valid11 = true;
                  }
                }
              }
            } else {
              const err60 = { instancePath, schemaPath: "#/allOf/0/oneOf/5/type", keyword: "type", params: { type: "object" }, message: "must be object" };
              if (vErrors === null) {
                vErrors = [err60];
              } else {
                vErrors.push(err60);
              }
              errors++;
            }
          }
          var _valid0 = _errs48 === errors;
          if (_valid0 && valid1) {
            valid1 = false;
            passing0 = [passing0, 5];
          } else {
            if (_valid0) {
              valid1 = true;
              passing0 = 5;
            }
          }
        }
      }
    }
  }
  if (!valid1) {
    const err61 = { instancePath, schemaPath: "#/allOf/0/oneOf", keyword: "oneOf", params: { passingSchemas: passing0 }, message: "must match exactly one schema in oneOf" };
    if (vErrors === null) {
      vErrors = [err61];
    } else {
      vErrors.push(err61);
    }
    errors++;
    validate10.errors = vErrors;
    return false;
  } else {
    errors = _errs2;
    if (vErrors !== null) {
      if (_errs2) {
        vErrors.length = _errs2;
      } else {
        vErrors = null;
      }
    }
  }
  if (errors === 0) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
      let missing11;
      if (data.version === void 0 && (missing11 = "version") || data.requestId === void 0 && (missing11 = "requestId") || data.contextDigest === void 0 && (missing11 = "contextDigest") || data.tool === void 0 && (missing11 = "tool") || data.arguments === void 0 && (missing11 = "arguments")) {
        validate10.errors = [{ instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: missing11 }, message: "must have required property '" + missing11 + "'" }];
        return false;
      } else {
        const _errs57 = errors;
        for (const key6 in data) {
          if (!(key6 === "version" || key6 === "requestId" || key6 === "contextDigest" || key6 === "tool" || key6 === "arguments")) {
            validate10.errors = [{ instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key6 }, message: "must NOT have additional properties" }];
            return false;
            break;
          }
        }
        if (_errs57 === errors) {
          if (data.version !== void 0) {
            let data18 = data.version;
            const _errs58 = errors;
            if (!(typeof data18 == "number" && (!(data18 % 1) && !isNaN(data18)) && isFinite(data18))) {
              validate10.errors = [{ instancePath: instancePath + "/version", schemaPath: "#/properties/version/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
              return false;
            }
            if (!(data18 === 1)) {
              validate10.errors = [{ instancePath: instancePath + "/version", schemaPath: "#/properties/version/enum", keyword: "enum", params: { allowedValues: schema11.properties.version.enum }, message: "must be equal to one of the allowed values" }];
              return false;
            }
            var valid13 = _errs58 === errors;
          } else {
            var valid13 = true;
          }
          if (valid13) {
            if (data.requestId !== void 0) {
              let data19 = data.requestId;
              const _errs60 = errors;
              if (errors === _errs60) {
                if (typeof data19 === "string") {
                  if (!pattern5.test(data19)) {
                    validate10.errors = [{ instancePath: instancePath + "/requestId", schemaPath: "#/properties/requestId/pattern", keyword: "pattern", params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, message: 'must match pattern "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$"' }];
                    return false;
                  }
                } else {
                  validate10.errors = [{ instancePath: instancePath + "/requestId", schemaPath: "#/properties/requestId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                  return false;
                }
              }
              var valid13 = _errs60 === errors;
            } else {
              var valid13 = true;
            }
            if (valid13) {
              if (data.contextDigest !== void 0) {
                let data20 = data.contextDigest;
                const _errs62 = errors;
                if (errors === _errs62) {
                  if (typeof data20 === "string") {
                    if (!pattern6.test(data20)) {
                      validate10.errors = [{ instancePath: instancePath + "/contextDigest", schemaPath: "#/properties/contextDigest/pattern", keyword: "pattern", params: { pattern: "^[a-f0-9]{64}$" }, message: 'must match pattern "^[a-f0-9]{64}$"' }];
                      return false;
                    }
                  } else {
                    validate10.errors = [{ instancePath: instancePath + "/contextDigest", schemaPath: "#/properties/contextDigest/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                    return false;
                  }
                }
                var valid13 = _errs62 === errors;
              } else {
                var valid13 = true;
              }
              if (valid13) {
                if (data.tool !== void 0) {
                  let data21 = data.tool;
                  const _errs64 = errors;
                  if (typeof data21 !== "string") {
                    validate10.errors = [{ instancePath: instancePath + "/tool", schemaPath: "#/properties/tool/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                    return false;
                  }
                  if (!(data21 === "clarify" || data21 === "find_clinics" || data21 === "find_slots" || data21 === "prepare_booking" || data21 === "read_schedule" || data21 === "answer_product_question")) {
                    validate10.errors = [{ instancePath: instancePath + "/tool", schemaPath: "#/properties/tool/enum", keyword: "enum", params: { allowedValues: schema11.properties.tool.enum }, message: "must be equal to one of the allowed values" }];
                    return false;
                  }
                  var valid13 = _errs64 === errors;
                } else {
                  var valid13 = true;
                }
                if (valid13) {
                  if (data.arguments !== void 0) {
                    let data22 = data.arguments;
                    const _errs66 = errors;
                    if (errors === _errs66) {
                      if (data22 && typeof data22 == "object" && !Array.isArray(data22)) {
                        const _errs68 = errors;
                        for (const key7 in data22) {
                          if (!(key7 === "field" || key7 === "clinicRef" || key7 === "slotRef" || key7 === "day" || key7 === "sourceRef")) {
                            validate10.errors = [{ instancePath: instancePath + "/arguments", schemaPath: "#/properties/arguments/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key7 }, message: "must NOT have additional properties" }];
                            return false;
                            break;
                          }
                        }
                        if (_errs68 === errors) {
                          if (data22.field !== void 0) {
                            let data23 = data22.field;
                            const _errs69 = errors;
                            if (typeof data23 !== "string") {
                              validate10.errors = [{ instancePath: instancePath + "/arguments/field", schemaPath: "#/properties/arguments/properties/field/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                              return false;
                            }
                            if (!(data23 === "clinic" || data23 === "service" || data23 === "time")) {
                              validate10.errors = [{ instancePath: instancePath + "/arguments/field", schemaPath: "#/properties/arguments/properties/field/enum", keyword: "enum", params: { allowedValues: schema11.properties.arguments.properties.field.enum }, message: "must be equal to one of the allowed values" }];
                              return false;
                            }
                            var valid14 = _errs69 === errors;
                          } else {
                            var valid14 = true;
                          }
                          if (valid14) {
                            if (data22.clinicRef !== void 0) {
                              let data24 = data22.clinicRef;
                              const _errs71 = errors;
                              if (errors === _errs71) {
                                if (typeof data24 === "string") {
                                  if (func2(data24) > 80) {
                                    validate10.errors = [{ instancePath: instancePath + "/arguments/clinicRef", schemaPath: "#/properties/arguments/properties/clinicRef/maxLength", keyword: "maxLength", params: { limit: 80 }, message: "must NOT have more than 80 characters" }];
                                    return false;
                                  } else {
                                    if (func2(data24) < 8) {
                                      validate10.errors = [{ instancePath: instancePath + "/arguments/clinicRef", schemaPath: "#/properties/arguments/properties/clinicRef/minLength", keyword: "minLength", params: { limit: 8 }, message: "must NOT have fewer than 8 characters" }];
                                      return false;
                                    } else {
                                      if (!pattern0.test(data24)) {
                                        validate10.errors = [{ instancePath: instancePath + "/arguments/clinicRef", schemaPath: "#/properties/arguments/properties/clinicRef/pattern", keyword: "pattern", params: { pattern: "^[A-Za-z0-9_-]+$" }, message: 'must match pattern "^[A-Za-z0-9_-]+$"' }];
                                        return false;
                                      }
                                    }
                                  }
                                } else {
                                  validate10.errors = [{ instancePath: instancePath + "/arguments/clinicRef", schemaPath: "#/properties/arguments/properties/clinicRef/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                  return false;
                                }
                              }
                              var valid14 = _errs71 === errors;
                            } else {
                              var valid14 = true;
                            }
                            if (valid14) {
                              if (data22.slotRef !== void 0) {
                                let data25 = data22.slotRef;
                                const _errs73 = errors;
                                if (errors === _errs73) {
                                  if (typeof data25 === "string") {
                                    if (func2(data25) > 80) {
                                      validate10.errors = [{ instancePath: instancePath + "/arguments/slotRef", schemaPath: "#/properties/arguments/properties/slotRef/maxLength", keyword: "maxLength", params: { limit: 80 }, message: "must NOT have more than 80 characters" }];
                                      return false;
                                    } else {
                                      if (func2(data25) < 8) {
                                        validate10.errors = [{ instancePath: instancePath + "/arguments/slotRef", schemaPath: "#/properties/arguments/properties/slotRef/minLength", keyword: "minLength", params: { limit: 8 }, message: "must NOT have fewer than 8 characters" }];
                                        return false;
                                      } else {
                                        if (!pattern0.test(data25)) {
                                          validate10.errors = [{ instancePath: instancePath + "/arguments/slotRef", schemaPath: "#/properties/arguments/properties/slotRef/pattern", keyword: "pattern", params: { pattern: "^[A-Za-z0-9_-]+$" }, message: 'must match pattern "^[A-Za-z0-9_-]+$"' }];
                                          return false;
                                        }
                                      }
                                    }
                                  } else {
                                    validate10.errors = [{ instancePath: instancePath + "/arguments/slotRef", schemaPath: "#/properties/arguments/properties/slotRef/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                    return false;
                                  }
                                }
                                var valid14 = _errs73 === errors;
                              } else {
                                var valid14 = true;
                              }
                              if (valid14) {
                                if (data22.day !== void 0) {
                                  let data26 = data22.day;
                                  const _errs75 = errors;
                                  if (errors === _errs75) {
                                    if (typeof data26 === "string") {
                                      if (!pattern3.test(data26)) {
                                        validate10.errors = [{ instancePath: instancePath + "/arguments/day", schemaPath: "#/properties/arguments/properties/day/pattern", keyword: "pattern", params: { pattern: "^[0-9]{4}-[0-9]{2}-[0-9]{2}$" }, message: 'must match pattern "^[0-9]{4}-[0-9]{2}-[0-9]{2}$"' }];
                                        return false;
                                      }
                                    } else {
                                      validate10.errors = [{ instancePath: instancePath + "/arguments/day", schemaPath: "#/properties/arguments/properties/day/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                      return false;
                                    }
                                  }
                                  var valid14 = _errs75 === errors;
                                } else {
                                  var valid14 = true;
                                }
                                if (valid14) {
                                  if (data22.sourceRef !== void 0) {
                                    let data27 = data22.sourceRef;
                                    const _errs77 = errors;
                                    if (errors === _errs77) {
                                      if (typeof data27 === "string") {
                                        if (func2(data27) > 80) {
                                          validate10.errors = [{ instancePath: instancePath + "/arguments/sourceRef", schemaPath: "#/properties/arguments/properties/sourceRef/maxLength", keyword: "maxLength", params: { limit: 80 }, message: "must NOT have more than 80 characters" }];
                                          return false;
                                        } else {
                                          if (func2(data27) < 8) {
                                            validate10.errors = [{ instancePath: instancePath + "/arguments/sourceRef", schemaPath: "#/properties/arguments/properties/sourceRef/minLength", keyword: "minLength", params: { limit: 8 }, message: "must NOT have fewer than 8 characters" }];
                                            return false;
                                          } else {
                                            if (!pattern0.test(data27)) {
                                              validate10.errors = [{ instancePath: instancePath + "/arguments/sourceRef", schemaPath: "#/properties/arguments/properties/sourceRef/pattern", keyword: "pattern", params: { pattern: "^[A-Za-z0-9_-]+$" }, message: 'must match pattern "^[A-Za-z0-9_-]+$"' }];
                                              return false;
                                            }
                                          }
                                        }
                                      } else {
                                        validate10.errors = [{ instancePath: instancePath + "/arguments/sourceRef", schemaPath: "#/properties/arguments/properties/sourceRef/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                        return false;
                                      }
                                    }
                                    var valid14 = _errs77 === errors;
                                  } else {
                                    var valid14 = true;
                                  }
                                }
                              }
                            }
                          }
                        }
                      } else {
                        validate10.errors = [{ instancePath: instancePath + "/arguments", schemaPath: "#/properties/arguments/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                        return false;
                      }
                    }
                    var valid13 = _errs66 === errors;
                  } else {
                    var valid13 = true;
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
  ai_plan_default as default,
  validate
};
