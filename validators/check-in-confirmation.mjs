// Generated from spec/openapi.yaml. Do not edit.
// check-in-confirmation.mjs
var validate = validate10;
var check_in_confirmation_default = validate10;
var schema11 = { "type": "object", "additionalProperties": false, "required": ["confirmPresent"], "properties": { "confirmPresent": { "type": "boolean", "enum": [true], "description": "Receptionist or owner has verified physical patient presence." } } };
function validate10(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) {
  let vErrors = null;
  let errors = 0;
  if (errors === 0) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
      let missing0;
      if (data.confirmPresent === void 0 && (missing0 = "confirmPresent")) {
        validate10.errors = [{ instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: missing0 }, message: "must have required property '" + missing0 + "'" }];
        return false;
      } else {
        const _errs1 = errors;
        for (const key0 in data) {
          if (!(key0 === "confirmPresent")) {
            validate10.errors = [{ instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" }];
            return false;
            break;
          }
        }
        if (_errs1 === errors) {
          if (data.confirmPresent !== void 0) {
            let data0 = data.confirmPresent;
            if (typeof data0 !== "boolean") {
              validate10.errors = [{ instancePath: instancePath + "/confirmPresent", schemaPath: "#/properties/confirmPresent/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
              return false;
            }
            if (!(data0 === true)) {
              validate10.errors = [{ instancePath: instancePath + "/confirmPresent", schemaPath: "#/properties/confirmPresent/enum", keyword: "enum", params: { allowedValues: schema11.properties.confirmPresent.enum }, message: "must be equal to one of the allowed values" }];
              return false;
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
  check_in_confirmation_default as default,
  validate
};
