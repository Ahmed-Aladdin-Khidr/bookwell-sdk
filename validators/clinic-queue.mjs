// Generated from spec/openapi.yaml. Do not edit.
// clinic-queue.mjs
var validate = validate10;
var clinic_queue_default = validate10;
var schema11 = { "type": "object", "additionalProperties": false, "required": ["clinicDay", "waiting", "inConsultation", "generatedAt", "refreshAfterSeconds"], "properties": { "clinicDay": { "type": "string", "pattern": "^[0-9]{4}-[0-9]{2}-[0-9]{2}$" }, "waiting": { "type": "integer", "format": "int64", "minimum": 0, "maximum": 9007199254740991, "description": "Confirmed-present clinic patients, including office/walk-in records; excludes absent reservations and private identities." }, "inConsultation": { "type": "integer", "format": "int64", "minimum": 0, "maximum": 9007199254740991 }, "generatedAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "refreshAfterSeconds": { "type": "integer", "enum": [15] }, "policy": { "type": "string", "enum": ["arrival", "managed"] } } };
var pattern0 = new RegExp("^[0-9]{4}-[0-9]{2}-[0-9]{2}$", "u");
function validate10(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) {
  let vErrors = null;
  let errors = 0;
  if (errors === 0) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
      let missing0;
      if (data.clinicDay === void 0 && (missing0 = "clinicDay") || data.waiting === void 0 && (missing0 = "waiting") || data.inConsultation === void 0 && (missing0 = "inConsultation") || data.generatedAt === void 0 && (missing0 = "generatedAt") || data.refreshAfterSeconds === void 0 && (missing0 = "refreshAfterSeconds")) {
        validate10.errors = [{ instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: missing0 }, message: "must have required property '" + missing0 + "'" }];
        return false;
      } else {
        const _errs1 = errors;
        for (const key0 in data) {
          if (!(key0 === "clinicDay" || key0 === "waiting" || key0 === "inConsultation" || key0 === "generatedAt" || key0 === "refreshAfterSeconds" || key0 === "policy")) {
            validate10.errors = [{ instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" }];
            return false;
            break;
          }
        }
        if (_errs1 === errors) {
          if (data.clinicDay !== void 0) {
            let data0 = data.clinicDay;
            const _errs2 = errors;
            if (errors === _errs2) {
              if (typeof data0 === "string") {
                if (!pattern0.test(data0)) {
                  validate10.errors = [{ instancePath: instancePath + "/clinicDay", schemaPath: "#/properties/clinicDay/pattern", keyword: "pattern", params: { pattern: "^[0-9]{4}-[0-9]{2}-[0-9]{2}$" }, message: 'must match pattern "^[0-9]{4}-[0-9]{2}-[0-9]{2}$"' }];
                  return false;
                }
              } else {
                validate10.errors = [{ instancePath: instancePath + "/clinicDay", schemaPath: "#/properties/clinicDay/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                return false;
              }
            }
            var valid0 = _errs2 === errors;
          } else {
            var valid0 = true;
          }
          if (valid0) {
            if (data.waiting !== void 0) {
              let data1 = data.waiting;
              const _errs4 = errors;
              if (!(typeof data1 == "number" && (!(data1 % 1) && !isNaN(data1)) && isFinite(data1))) {
                validate10.errors = [{ instancePath: instancePath + "/waiting", schemaPath: "#/properties/waiting/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                return false;
              }
              if (errors === _errs4) {
                if (typeof data1 == "number" && isFinite(data1)) {
                  if (data1 > 9007199254740991 || isNaN(data1)) {
                    validate10.errors = [{ instancePath: instancePath + "/waiting", schemaPath: "#/properties/waiting/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                    return false;
                  } else {
                    if (data1 < 0 || isNaN(data1)) {
                      validate10.errors = [{ instancePath: instancePath + "/waiting", schemaPath: "#/properties/waiting/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" }];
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
              if (data.inConsultation !== void 0) {
                let data2 = data.inConsultation;
                const _errs6 = errors;
                if (!(typeof data2 == "number" && (!(data2 % 1) && !isNaN(data2)) && isFinite(data2))) {
                  validate10.errors = [{ instancePath: instancePath + "/inConsultation", schemaPath: "#/properties/inConsultation/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                  return false;
                }
                if (errors === _errs6) {
                  if (typeof data2 == "number" && isFinite(data2)) {
                    if (data2 > 9007199254740991 || isNaN(data2)) {
                      validate10.errors = [{ instancePath: instancePath + "/inConsultation", schemaPath: "#/properties/inConsultation/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                      return false;
                    } else {
                      if (data2 < 0 || isNaN(data2)) {
                        validate10.errors = [{ instancePath: instancePath + "/inConsultation", schemaPath: "#/properties/inConsultation/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" }];
                        return false;
                      }
                    }
                  }
                }
                var valid0 = _errs6 === errors;
              } else {
                var valid0 = true;
              }
              if (valid0) {
                if (data.generatedAt !== void 0) {
                  let data3 = data.generatedAt;
                  const _errs8 = errors;
                  if (!(typeof data3 == "number" && (!(data3 % 1) && !isNaN(data3)) && isFinite(data3))) {
                    validate10.errors = [{ instancePath: instancePath + "/generatedAt", schemaPath: "#/properties/generatedAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                    return false;
                  }
                  if (errors === _errs8) {
                    if (typeof data3 == "number" && isFinite(data3)) {
                      if (data3 > 9007199254740991 || isNaN(data3)) {
                        validate10.errors = [{ instancePath: instancePath + "/generatedAt", schemaPath: "#/properties/generatedAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                        return false;
                      } else {
                        if (data3 < 1 || isNaN(data3)) {
                          validate10.errors = [{ instancePath: instancePath + "/generatedAt", schemaPath: "#/properties/generatedAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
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
                  if (data.refreshAfterSeconds !== void 0) {
                    let data4 = data.refreshAfterSeconds;
                    const _errs10 = errors;
                    if (!(typeof data4 == "number" && (!(data4 % 1) && !isNaN(data4)) && isFinite(data4))) {
                      validate10.errors = [{ instancePath: instancePath + "/refreshAfterSeconds", schemaPath: "#/properties/refreshAfterSeconds/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                      return false;
                    }
                    if (!(data4 === 15)) {
                      validate10.errors = [{ instancePath: instancePath + "/refreshAfterSeconds", schemaPath: "#/properties/refreshAfterSeconds/enum", keyword: "enum", params: { allowedValues: schema11.properties.refreshAfterSeconds.enum }, message: "must be equal to one of the allowed values" }];
                      return false;
                    }
                    var valid0 = _errs10 === errors;
                  } else {
                    var valid0 = true;
                  }
                  if (valid0) {
                    if (data.policy !== void 0) {
                      let data5 = data.policy;
                      const _errs12 = errors;
                      if (typeof data5 !== "string") {
                        validate10.errors = [{ instancePath: instancePath + "/policy", schemaPath: "#/properties/policy/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                        return false;
                      }
                      if (!(data5 === "arrival" || data5 === "managed")) {
                        validate10.errors = [{ instancePath: instancePath + "/policy", schemaPath: "#/properties/policy/enum", keyword: "enum", params: { allowedValues: schema11.properties.policy.enum }, message: "must be equal to one of the allowed values" }];
                        return false;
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
  clinic_queue_default as default,
  validate
};
