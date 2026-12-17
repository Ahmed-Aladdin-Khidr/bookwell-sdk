// Generated from spec/openapi.yaml. Do not edit.
// my-appointment-queue.mjs
var validate = validate10;
var my_appointment_queue_default = validate10;
var schema11 = { "type": "object", "additionalProperties": false, "required": ["queue", "status", "position", "practitionerAvailable", "clinicianInConsultation", "isCurrentClinicDay"], "properties": { "queue": { "type": "object", "additionalProperties": false, "required": ["clinicDay", "waiting", "inConsultation", "generatedAt", "refreshAfterSeconds"], "properties": { "clinicDay": { "type": "string", "pattern": "^[0-9]{4}-[0-9]{2}-[0-9]{2}$" }, "waiting": { "type": "integer", "format": "int64", "minimum": 0, "maximum": 9007199254740991, "description": "Confirmed-present clinic patients, including office/walk-in records; excludes absent reservations and private identities." }, "inConsultation": { "type": "integer", "format": "int64", "minimum": 0, "maximum": 9007199254740991 }, "generatedAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "refreshAfterSeconds": { "type": "integer", "enum": [15] }, "policy": { "type": "string", "enum": ["arrival", "managed"] } } }, "status": { "type": "string", "enum": ["scheduled", "checked_in", "in_consultation", "completed", "cancelled", "no_show"] }, "position": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991, "nullable": true, "description": "Own one-based position in the assigned clinician queue only; null before check-in, outside the appointment day, on handover, after start or in any terminal state." }, "practitionerAvailable": { "type": "boolean" }, "clinicianInConsultation": { "type": "boolean", "description": "Whether the assigned clinician is currently with a patient; never an identity or consultation record." }, "isCurrentClinicDay": { "type": "boolean" } } };
var pattern0 = new RegExp("^[0-9]{4}-[0-9]{2}-[0-9]{2}$", "u");
function validate10(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) {
  let vErrors = null;
  let errors = 0;
  if (errors === 0) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
      let missing0;
      if (data.queue === void 0 && (missing0 = "queue") || data.status === void 0 && (missing0 = "status") || data.position === void 0 && (missing0 = "position") || data.practitionerAvailable === void 0 && (missing0 = "practitionerAvailable") || data.clinicianInConsultation === void 0 && (missing0 = "clinicianInConsultation") || data.isCurrentClinicDay === void 0 && (missing0 = "isCurrentClinicDay")) {
        validate10.errors = [{ instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: missing0 }, message: "must have required property '" + missing0 + "'" }];
        return false;
      } else {
        const _errs1 = errors;
        for (const key0 in data) {
          if (!(key0 === "queue" || key0 === "status" || key0 === "position" || key0 === "practitionerAvailable" || key0 === "clinicianInConsultation" || key0 === "isCurrentClinicDay")) {
            validate10.errors = [{ instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" }];
            return false;
            break;
          }
        }
        if (_errs1 === errors) {
          if (data.queue !== void 0) {
            let data0 = data.queue;
            const _errs2 = errors;
            if (errors === _errs2) {
              if (data0 && typeof data0 == "object" && !Array.isArray(data0)) {
                let missing1;
                if (data0.clinicDay === void 0 && (missing1 = "clinicDay") || data0.waiting === void 0 && (missing1 = "waiting") || data0.inConsultation === void 0 && (missing1 = "inConsultation") || data0.generatedAt === void 0 && (missing1 = "generatedAt") || data0.refreshAfterSeconds === void 0 && (missing1 = "refreshAfterSeconds")) {
                  validate10.errors = [{ instancePath: instancePath + "/queue", schemaPath: "#/properties/queue/required", keyword: "required", params: { missingProperty: missing1 }, message: "must have required property '" + missing1 + "'" }];
                  return false;
                } else {
                  const _errs4 = errors;
                  for (const key1 in data0) {
                    if (!(key1 === "clinicDay" || key1 === "waiting" || key1 === "inConsultation" || key1 === "generatedAt" || key1 === "refreshAfterSeconds" || key1 === "policy")) {
                      validate10.errors = [{ instancePath: instancePath + "/queue", schemaPath: "#/properties/queue/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key1 }, message: "must NOT have additional properties" }];
                      return false;
                      break;
                    }
                  }
                  if (_errs4 === errors) {
                    if (data0.clinicDay !== void 0) {
                      let data1 = data0.clinicDay;
                      const _errs5 = errors;
                      if (errors === _errs5) {
                        if (typeof data1 === "string") {
                          if (!pattern0.test(data1)) {
                            validate10.errors = [{ instancePath: instancePath + "/queue/clinicDay", schemaPath: "#/properties/queue/properties/clinicDay/pattern", keyword: "pattern", params: { pattern: "^[0-9]{4}-[0-9]{2}-[0-9]{2}$" }, message: 'must match pattern "^[0-9]{4}-[0-9]{2}-[0-9]{2}$"' }];
                            return false;
                          }
                        } else {
                          validate10.errors = [{ instancePath: instancePath + "/queue/clinicDay", schemaPath: "#/properties/queue/properties/clinicDay/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                          return false;
                        }
                      }
                      var valid1 = _errs5 === errors;
                    } else {
                      var valid1 = true;
                    }
                    if (valid1) {
                      if (data0.waiting !== void 0) {
                        let data2 = data0.waiting;
                        const _errs7 = errors;
                        if (!(typeof data2 == "number" && (!(data2 % 1) && !isNaN(data2)) && isFinite(data2))) {
                          validate10.errors = [{ instancePath: instancePath + "/queue/waiting", schemaPath: "#/properties/queue/properties/waiting/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                          return false;
                        }
                        if (errors === _errs7) {
                          if (typeof data2 == "number" && isFinite(data2)) {
                            if (data2 > 9007199254740991 || isNaN(data2)) {
                              validate10.errors = [{ instancePath: instancePath + "/queue/waiting", schemaPath: "#/properties/queue/properties/waiting/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                              return false;
                            } else {
                              if (data2 < 0 || isNaN(data2)) {
                                validate10.errors = [{ instancePath: instancePath + "/queue/waiting", schemaPath: "#/properties/queue/properties/waiting/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" }];
                                return false;
                              }
                            }
                          }
                        }
                        var valid1 = _errs7 === errors;
                      } else {
                        var valid1 = true;
                      }
                      if (valid1) {
                        if (data0.inConsultation !== void 0) {
                          let data3 = data0.inConsultation;
                          const _errs9 = errors;
                          if (!(typeof data3 == "number" && (!(data3 % 1) && !isNaN(data3)) && isFinite(data3))) {
                            validate10.errors = [{ instancePath: instancePath + "/queue/inConsultation", schemaPath: "#/properties/queue/properties/inConsultation/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                            return false;
                          }
                          if (errors === _errs9) {
                            if (typeof data3 == "number" && isFinite(data3)) {
                              if (data3 > 9007199254740991 || isNaN(data3)) {
                                validate10.errors = [{ instancePath: instancePath + "/queue/inConsultation", schemaPath: "#/properties/queue/properties/inConsultation/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                return false;
                              } else {
                                if (data3 < 0 || isNaN(data3)) {
                                  validate10.errors = [{ instancePath: instancePath + "/queue/inConsultation", schemaPath: "#/properties/queue/properties/inConsultation/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" }];
                                  return false;
                                }
                              }
                            }
                          }
                          var valid1 = _errs9 === errors;
                        } else {
                          var valid1 = true;
                        }
                        if (valid1) {
                          if (data0.generatedAt !== void 0) {
                            let data4 = data0.generatedAt;
                            const _errs11 = errors;
                            if (!(typeof data4 == "number" && (!(data4 % 1) && !isNaN(data4)) && isFinite(data4))) {
                              validate10.errors = [{ instancePath: instancePath + "/queue/generatedAt", schemaPath: "#/properties/queue/properties/generatedAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                              return false;
                            }
                            if (errors === _errs11) {
                              if (typeof data4 == "number" && isFinite(data4)) {
                                if (data4 > 9007199254740991 || isNaN(data4)) {
                                  validate10.errors = [{ instancePath: instancePath + "/queue/generatedAt", schemaPath: "#/properties/queue/properties/generatedAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                  return false;
                                } else {
                                  if (data4 < 1 || isNaN(data4)) {
                                    validate10.errors = [{ instancePath: instancePath + "/queue/generatedAt", schemaPath: "#/properties/queue/properties/generatedAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                    return false;
                                  }
                                }
                              }
                            }
                            var valid1 = _errs11 === errors;
                          } else {
                            var valid1 = true;
                          }
                          if (valid1) {
                            if (data0.refreshAfterSeconds !== void 0) {
                              let data5 = data0.refreshAfterSeconds;
                              const _errs13 = errors;
                              if (!(typeof data5 == "number" && (!(data5 % 1) && !isNaN(data5)) && isFinite(data5))) {
                                validate10.errors = [{ instancePath: instancePath + "/queue/refreshAfterSeconds", schemaPath: "#/properties/queue/properties/refreshAfterSeconds/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                return false;
                              }
                              if (!(data5 === 15)) {
                                validate10.errors = [{ instancePath: instancePath + "/queue/refreshAfterSeconds", schemaPath: "#/properties/queue/properties/refreshAfterSeconds/enum", keyword: "enum", params: { allowedValues: schema11.properties.queue.properties.refreshAfterSeconds.enum }, message: "must be equal to one of the allowed values" }];
                                return false;
                              }
                              var valid1 = _errs13 === errors;
                            } else {
                              var valid1 = true;
                            }
                            if (valid1) {
                              if (data0.policy !== void 0) {
                                let data6 = data0.policy;
                                const _errs15 = errors;
                                if (typeof data6 !== "string") {
                                  validate10.errors = [{ instancePath: instancePath + "/queue/policy", schemaPath: "#/properties/queue/properties/policy/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                  return false;
                                }
                                if (!(data6 === "arrival" || data6 === "managed")) {
                                  validate10.errors = [{ instancePath: instancePath + "/queue/policy", schemaPath: "#/properties/queue/properties/policy/enum", keyword: "enum", params: { allowedValues: schema11.properties.queue.properties.policy.enum }, message: "must be equal to one of the allowed values" }];
                                  return false;
                                }
                                var valid1 = _errs15 === errors;
                              } else {
                                var valid1 = true;
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              } else {
                validate10.errors = [{ instancePath: instancePath + "/queue", schemaPath: "#/properties/queue/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                return false;
              }
            }
            var valid0 = _errs2 === errors;
          } else {
            var valid0 = true;
          }
          if (valid0) {
            if (data.status !== void 0) {
              let data7 = data.status;
              const _errs17 = errors;
              if (typeof data7 !== "string") {
                validate10.errors = [{ instancePath: instancePath + "/status", schemaPath: "#/properties/status/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                return false;
              }
              if (!(data7 === "scheduled" || data7 === "checked_in" || data7 === "in_consultation" || data7 === "completed" || data7 === "cancelled" || data7 === "no_show")) {
                validate10.errors = [{ instancePath: instancePath + "/status", schemaPath: "#/properties/status/enum", keyword: "enum", params: { allowedValues: schema11.properties.status.enum }, message: "must be equal to one of the allowed values" }];
                return false;
              }
              var valid0 = _errs17 === errors;
            } else {
              var valid0 = true;
            }
            if (valid0) {
              if (data.position !== void 0) {
                let data8 = data.position;
                const _errs19 = errors;
                if (!(typeof data8 == "number" && (!(data8 % 1) && !isNaN(data8)) && isFinite(data8)) && data8 !== null) {
                  validate10.errors = [{ instancePath: instancePath + "/position", schemaPath: "#/properties/position/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                  return false;
                }
                if (errors === _errs19) {
                  if (typeof data8 == "number" && isFinite(data8)) {
                    if (data8 > 9007199254740991 || isNaN(data8)) {
                      validate10.errors = [{ instancePath: instancePath + "/position", schemaPath: "#/properties/position/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                      return false;
                    } else {
                      if (data8 < 1 || isNaN(data8)) {
                        validate10.errors = [{ instancePath: instancePath + "/position", schemaPath: "#/properties/position/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                        return false;
                      }
                    }
                  }
                }
                var valid0 = _errs19 === errors;
              } else {
                var valid0 = true;
              }
              if (valid0) {
                if (data.practitionerAvailable !== void 0) {
                  const _errs22 = errors;
                  if (typeof data.practitionerAvailable !== "boolean") {
                    validate10.errors = [{ instancePath: instancePath + "/practitionerAvailable", schemaPath: "#/properties/practitionerAvailable/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                    return false;
                  }
                  var valid0 = _errs22 === errors;
                } else {
                  var valid0 = true;
                }
                if (valid0) {
                  if (data.clinicianInConsultation !== void 0) {
                    const _errs24 = errors;
                    if (typeof data.clinicianInConsultation !== "boolean") {
                      validate10.errors = [{ instancePath: instancePath + "/clinicianInConsultation", schemaPath: "#/properties/clinicianInConsultation/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                      return false;
                    }
                    var valid0 = _errs24 === errors;
                  } else {
                    var valid0 = true;
                  }
                  if (valid0) {
                    if (data.isCurrentClinicDay !== void 0) {
                      const _errs26 = errors;
                      if (typeof data.isCurrentClinicDay !== "boolean") {
                        validate10.errors = [{ instancePath: instancePath + "/isCurrentClinicDay", schemaPath: "#/properties/isCurrentClinicDay/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                        return false;
                      }
                      var valid0 = _errs26 === errors;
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
  my_appointment_queue_default as default,
  validate
};
