// Generated from spec/openapi.yaml. Do not edit.
// clinic-slot-replacement.mjs
var validate = validate10;
var clinic_slot_replacement_default = validate10;
var schema11 = { "type": "object", "additionalProperties": false, "required": ["source", "appointmentId", "confirmReplacement", "confirmPhoneFollowUp"], "properties": { "source": { "type": "string", "enum": ["patient", "office"] }, "appointmentId": { "type": "string", "pattern": "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, "confirmReplacement": { "type": "boolean", "enum": [true] }, "confirmPhoneFollowUp": { "type": "boolean", "enum": [true] } }, "description": "Explicitly replace one unarrived reservation in the same clinic and slot. Never replace a checked-in/in-consultation patient or silently delete the old record." };
var pattern0 = new RegExp("^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$", "u");
function validate10(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) {
  let vErrors = null;
  let errors = 0;
  if (errors === 0) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
      let missing0;
      if (data.source === void 0 && (missing0 = "source") || data.appointmentId === void 0 && (missing0 = "appointmentId") || data.confirmReplacement === void 0 && (missing0 = "confirmReplacement") || data.confirmPhoneFollowUp === void 0 && (missing0 = "confirmPhoneFollowUp")) {
        validate10.errors = [{ instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: missing0 }, message: "must have required property '" + missing0 + "'" }];
        return false;
      } else {
        const _errs1 = errors;
        for (const key0 in data) {
          if (!(key0 === "source" || key0 === "appointmentId" || key0 === "confirmReplacement" || key0 === "confirmPhoneFollowUp")) {
            validate10.errors = [{ instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" }];
            return false;
            break;
          }
        }
        if (_errs1 === errors) {
          if (data.source !== void 0) {
            let data0 = data.source;
            const _errs2 = errors;
            if (typeof data0 !== "string") {
              validate10.errors = [{ instancePath: instancePath + "/source", schemaPath: "#/properties/source/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
              return false;
            }
            if (!(data0 === "patient" || data0 === "office")) {
              validate10.errors = [{ instancePath: instancePath + "/source", schemaPath: "#/properties/source/enum", keyword: "enum", params: { allowedValues: schema11.properties.source.enum }, message: "must be equal to one of the allowed values" }];
              return false;
            }
            var valid0 = _errs2 === errors;
          } else {
            var valid0 = true;
          }
          if (valid0) {
            if (data.appointmentId !== void 0) {
              let data1 = data.appointmentId;
              const _errs4 = errors;
              if (errors === _errs4) {
                if (typeof data1 === "string") {
                  if (!pattern0.test(data1)) {
                    validate10.errors = [{ instancePath: instancePath + "/appointmentId", schemaPath: "#/properties/appointmentId/pattern", keyword: "pattern", params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, message: 'must match pattern "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$"' }];
                    return false;
                  }
                } else {
                  validate10.errors = [{ instancePath: instancePath + "/appointmentId", schemaPath: "#/properties/appointmentId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                  return false;
                }
              }
              var valid0 = _errs4 === errors;
            } else {
              var valid0 = true;
            }
            if (valid0) {
              if (data.confirmReplacement !== void 0) {
                let data2 = data.confirmReplacement;
                const _errs6 = errors;
                if (typeof data2 !== "boolean") {
                  validate10.errors = [{ instancePath: instancePath + "/confirmReplacement", schemaPath: "#/properties/confirmReplacement/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                  return false;
                }
                if (!(data2 === true)) {
                  validate10.errors = [{ instancePath: instancePath + "/confirmReplacement", schemaPath: "#/properties/confirmReplacement/enum", keyword: "enum", params: { allowedValues: schema11.properties.confirmReplacement.enum }, message: "must be equal to one of the allowed values" }];
                  return false;
                }
                var valid0 = _errs6 === errors;
              } else {
                var valid0 = true;
              }
              if (valid0) {
                if (data.confirmPhoneFollowUp !== void 0) {
                  let data3 = data.confirmPhoneFollowUp;
                  const _errs8 = errors;
                  if (typeof data3 !== "boolean") {
                    validate10.errors = [{ instancePath: instancePath + "/confirmPhoneFollowUp", schemaPath: "#/properties/confirmPhoneFollowUp/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                    return false;
                  }
                  if (!(data3 === true)) {
                    validate10.errors = [{ instancePath: instancePath + "/confirmPhoneFollowUp", schemaPath: "#/properties/confirmPhoneFollowUp/enum", keyword: "enum", params: { allowedValues: schema11.properties.confirmPhoneFollowUp.enum }, message: "must be equal to one of the allowed values" }];
                    return false;
                  }
                  var valid0 = _errs8 === errors;
                } else {
                  var valid0 = true;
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
  clinic_slot_replacement_default as default,
  validate
};
