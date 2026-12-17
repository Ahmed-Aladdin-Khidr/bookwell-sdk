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

// clinic-booking-lookup.mjs
var validate = validate10;
var clinic_booking_lookup_default = validate10;
var schema11 = { "type": "object", "additionalProperties": false, "required": ["appointments", "officeAppointments", "truncated"], "properties": { "appointments": { "type": "array", "maxItems": 50, "items": { "type": "object", "additionalProperties": false, "required": ["appointment", "patient"], "properties": { "appointment": { "type": "object", "additionalProperties": false, "required": ["id", "slotId", "clinic", "practitioner", "startsAt", "endsAt", "kind", "status", "practitionerAvailable"], "properties": { "id": { "type": "string", "pattern": "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, "slotId": { "type": "string", "pattern": "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, "clinic": { "type": "object", "additionalProperties": false, "description": "Deliberate public contact/location snapshot at booking, never the private workspace/account profile.", "required": ["clinicId", "slug", "name", "nameAr", "location", "locationAr", "publicPhone", "publicEmail", "timezone"], "properties": { "clinicId": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "slug": { "type": "string", "pattern": "^clinic-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$" }, "name": { "type": "string", "minLength": 2, "maxLength": 100 }, "nameAr": { "type": "string", "maxLength": 100 }, "location": { "type": "string", "minLength": 2, "maxLength": 160 }, "locationAr": { "type": "string", "maxLength": 160 }, "publicPhone": { "type": "string", "maxLength": 30, "pattern": "^[0-9+() .-]*$" }, "publicEmail": { "type": "string", "maxLength": 254, "pattern": "^(?:$|[^\\s@]+@(?=[^\\s@].*\\.[^\\s@])[^\\s@]+)$" }, "timezone": { "type": "string", "minLength": 1, "maxLength": 100 } } }, "practitioner": { "type": "object", "additionalProperties": false, "required": ["publicName", "publicNameAr"], "properties": { "publicName": { "type": "string", "minLength": 2, "maxLength": 100 }, "publicNameAr": { "type": "string", "maxLength": 100 } } }, "startsAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "endsAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "kind": { "type": "string", "enum": ["clinic", "video"] }, "status": { "type": "string", "description": "Patient booking reserves immediately as scheduled. Office confirmation is optional in advance or combined with reception check-in. Existing clinical workflow states remain unchanged.", "enum": ["scheduled", "checked_in", "in_consultation", "completed", "cancelled", "no_show"] }, "arrivalRequestedAt": { "type": "integer", "format": "int64", "nullable": true, "minimum": 1, "maximum": 9007199254740991, "description": "First patient arrival request; optional for pre-arrival API compatibility." }, "checkedInAt": { "type": "integer", "format": "int64", "nullable": true, "minimum": 1, "maximum": 9007199254740991, "description": "First staff-confirmed physical arrival; optional for pre-arrival API compatibility." }, "practitionerAvailable": { "type": "boolean", "description": "Current assigned-practitioner access is still valid; false means the patient should contact the clinic for handover, not that the record has disappeared." }, "bookingConfirmedAt": { "type": "integer", "format": "int64", "nullable": true, "minimum": 1, "maximum": 9007199254740991, "description": "First clinic booking confirmation, distinct from physical arrival. Missing/null means reserved without recorded clinic confirmation." }, "cancellation": { "type": "object", "additionalProperties": false, "required": ["reason", "at", "phoneFollowUpRequired"], "properties": { "reason": { "type": "string", "enum": ["clinic_rejected", "slot_reassigned"] }, "at": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "phoneFollowUpRequired": { "type": "boolean" } } } } }, "patient": { "type": "object", "additionalProperties": false, "required": ["name", "email", "phone"], "properties": { "name": { "type": "string", "maxLength": 100 }, "email": { "type": "string", "minLength": 3, "maxLength": 254, "pattern": "^[^\\s@<>]+@(?=[^\\s@<>].*\\.[^\\s@<>])[^\\s@<>]+$" }, "phone": { "type": "string", "maxLength": 30, "pattern": "^[0-9+() .-]*$" } } }, "canManageConsultation": { "type": "boolean", "description": "Server-computed current assigned-practitioner access for this viewer. Missing means false. Clinic ownership alone does not grant access; this is a UI capability hint and the server always rechecks transitions." }, "canConfirmBooking": { "type": "boolean", "description": "Current owner/office-assistant capability hint; server rechecks all writes." }, "canRejectBooking": { "type": "boolean" }, "queueRank": { "type": "integer", "format": "int64", "minimum": -9007199254740991, "maximum": 9007199254740991, "nullable": true } } } }, "officeAppointments": { "type": "array", "maxItems": 50, "items": { "type": "object", "additionalProperties": false, "required": ["id", "clinicId", "slotId", "source", "contact", "practitioner", "startsAt", "endsAt", "timezone", "status", "bookingConfirmedAt", "checkedInAt", "canManageConsultation"], "properties": { "id": { "type": "string", "pattern": "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, "clinicId": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "slotId": { "type": "string", "pattern": "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, "source": { "type": "string", "enum": ["office", "walk_in"] }, "contact": { "type": "object", "additionalProperties": false, "required": ["name", "phone"], "properties": { "name": { "type": "string", "minLength": 1, "maxLength": 100, "pattern": "\\S" }, "phone": { "type": "string", "minLength": 8, "maxLength": 16, "pattern": "^\\+[1-9][0-9]{6,14}$", "description": "Private clinic contact, never AI context or analytics. No SMS ownership verification in early access." } } }, "practitioner": { "type": "object", "additionalProperties": false, "required": ["publicName", "publicNameAr"], "properties": { "publicName": { "type": "string", "minLength": 2, "maxLength": 100 }, "publicNameAr": { "type": "string", "maxLength": 100 } } }, "startsAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "endsAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "timezone": { "type": "string", "maxLength": 64 }, "status": { "type": "string", "enum": ["scheduled", "checked_in", "in_consultation", "completed", "cancelled", "no_show"] }, "bookingConfirmedAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991, "nullable": true }, "checkedInAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991, "nullable": true }, "queueRank": { "type": "integer", "format": "int64", "minimum": -9007199254740991, "maximum": 9007199254740991, "nullable": true }, "canManageConsultation": { "type": "boolean" }, "cancellation": { "type": "object", "additionalProperties": false, "required": ["reason", "at", "phoneFollowUpRequired"], "properties": { "reason": { "type": "string", "enum": ["clinic_rejected", "slot_reassigned"] }, "at": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "phoneFollowUpRequired": { "type": "boolean" } } } }, "description": "Private clinic-owned office/walk-in record. It is not a Firebase user, a patient-owned appointment or a public queue entry." } }, "truncated": { "type": "boolean" } }, "description": "Current-clinic, staff-authorized active bookings only. Exact contact lookup is in the POST body, never URLs or analytics." };
var func2 = Object.prototype.hasOwnProperty;
var func4 = require_ucs2length().default;
var pattern0 = new RegExp("^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$", "u");
var pattern2 = new RegExp("^clinic-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$", "u");
var pattern3 = new RegExp("^[0-9+() .-]*$", "u");
var pattern4 = new RegExp("^(?:$|[^\\s@]+@(?=[^\\s@].*\\.[^\\s@])[^\\s@]+)$", "u");
var pattern5 = new RegExp("^[^\\s@<>]+@(?=[^\\s@<>].*\\.[^\\s@<>])[^\\s@<>]+$", "u");
var pattern9 = new RegExp("\\S", "u");
var pattern10 = new RegExp("^\\+[1-9][0-9]{6,14}$", "u");
function validate10(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) {
  let vErrors = null;
  let errors = 0;
  if (errors === 0) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
      let missing0;
      if (data.appointments === void 0 && (missing0 = "appointments") || data.officeAppointments === void 0 && (missing0 = "officeAppointments") || data.truncated === void 0 && (missing0 = "truncated")) {
        validate10.errors = [{ instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: missing0 }, message: "must have required property '" + missing0 + "'" }];
        return false;
      } else {
        const _errs1 = errors;
        for (const key0 in data) {
          if (!(key0 === "appointments" || key0 === "officeAppointments" || key0 === "truncated")) {
            validate10.errors = [{ instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" }];
            return false;
            break;
          }
        }
        if (_errs1 === errors) {
          if (data.appointments !== void 0) {
            let data0 = data.appointments;
            const _errs2 = errors;
            if (errors === _errs2) {
              if (Array.isArray(data0)) {
                if (data0.length > 50) {
                  validate10.errors = [{ instancePath: instancePath + "/appointments", schemaPath: "#/properties/appointments/maxItems", keyword: "maxItems", params: { limit: 50 }, message: "must NOT have more than 50 items" }];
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
                        if (data1.appointment === void 0 && (missing1 = "appointment") || data1.patient === void 0 && (missing1 = "patient")) {
                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0, schemaPath: "#/properties/appointments/items/required", keyword: "required", params: { missingProperty: missing1 }, message: "must have required property '" + missing1 + "'" }];
                          return false;
                        } else {
                          const _errs6 = errors;
                          for (const key1 in data1) {
                            if (!(key1 === "appointment" || key1 === "patient" || key1 === "canManageConsultation" || key1 === "canConfirmBooking" || key1 === "canRejectBooking" || key1 === "queueRank")) {
                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0, schemaPath: "#/properties/appointments/items/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key1 }, message: "must NOT have additional properties" }];
                              return false;
                              break;
                            }
                          }
                          if (_errs6 === errors) {
                            if (data1.appointment !== void 0) {
                              let data2 = data1.appointment;
                              const _errs7 = errors;
                              if (errors === _errs7) {
                                if (data2 && typeof data2 == "object" && !Array.isArray(data2)) {
                                  let missing2;
                                  if (data2.id === void 0 && (missing2 = "id") || data2.slotId === void 0 && (missing2 = "slotId") || data2.clinic === void 0 && (missing2 = "clinic") || data2.practitioner === void 0 && (missing2 = "practitioner") || data2.startsAt === void 0 && (missing2 = "startsAt") || data2.endsAt === void 0 && (missing2 = "endsAt") || data2.kind === void 0 && (missing2 = "kind") || data2.status === void 0 && (missing2 = "status") || data2.practitionerAvailable === void 0 && (missing2 = "practitionerAvailable")) {
                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment", schemaPath: "#/properties/appointments/items/properties/appointment/required", keyword: "required", params: { missingProperty: missing2 }, message: "must have required property '" + missing2 + "'" }];
                                    return false;
                                  } else {
                                    const _errs9 = errors;
                                    for (const key2 in data2) {
                                      if (!func2.call(schema11.properties.appointments.items.properties.appointment.properties, key2)) {
                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment", schemaPath: "#/properties/appointments/items/properties/appointment/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key2 }, message: "must NOT have additional properties" }];
                                        return false;
                                        break;
                                      }
                                    }
                                    if (_errs9 === errors) {
                                      if (data2.id !== void 0) {
                                        let data3 = data2.id;
                                        const _errs10 = errors;
                                        if (errors === _errs10) {
                                          if (typeof data3 === "string") {
                                            if (!pattern0.test(data3)) {
                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/id", schemaPath: "#/properties/appointments/items/properties/appointment/properties/id/pattern", keyword: "pattern", params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, message: 'must match pattern "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$"' }];
                                              return false;
                                            }
                                          } else {
                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/id", schemaPath: "#/properties/appointments/items/properties/appointment/properties/id/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                            return false;
                                          }
                                        }
                                        var valid3 = _errs10 === errors;
                                      } else {
                                        var valid3 = true;
                                      }
                                      if (valid3) {
                                        if (data2.slotId !== void 0) {
                                          let data4 = data2.slotId;
                                          const _errs12 = errors;
                                          if (errors === _errs12) {
                                            if (typeof data4 === "string") {
                                              if (!pattern0.test(data4)) {
                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/slotId", schemaPath: "#/properties/appointments/items/properties/appointment/properties/slotId/pattern", keyword: "pattern", params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, message: 'must match pattern "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$"' }];
                                                return false;
                                              }
                                            } else {
                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/slotId", schemaPath: "#/properties/appointments/items/properties/appointment/properties/slotId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                              return false;
                                            }
                                          }
                                          var valid3 = _errs12 === errors;
                                        } else {
                                          var valid3 = true;
                                        }
                                        if (valid3) {
                                          if (data2.clinic !== void 0) {
                                            let data5 = data2.clinic;
                                            const _errs14 = errors;
                                            if (errors === _errs14) {
                                              if (data5 && typeof data5 == "object" && !Array.isArray(data5)) {
                                                let missing3;
                                                if (data5.clinicId === void 0 && (missing3 = "clinicId") || data5.slug === void 0 && (missing3 = "slug") || data5.name === void 0 && (missing3 = "name") || data5.nameAr === void 0 && (missing3 = "nameAr") || data5.location === void 0 && (missing3 = "location") || data5.locationAr === void 0 && (missing3 = "locationAr") || data5.publicPhone === void 0 && (missing3 = "publicPhone") || data5.publicEmail === void 0 && (missing3 = "publicEmail") || data5.timezone === void 0 && (missing3 = "timezone")) {
                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/required", keyword: "required", params: { missingProperty: missing3 }, message: "must have required property '" + missing3 + "'" }];
                                                  return false;
                                                } else {
                                                  const _errs16 = errors;
                                                  for (const key3 in data5) {
                                                    if (!func2.call(schema11.properties.appointments.items.properties.appointment.properties.clinic.properties, key3)) {
                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key3 }, message: "must NOT have additional properties" }];
                                                      return false;
                                                      break;
                                                    }
                                                  }
                                                  if (_errs16 === errors) {
                                                    if (data5.clinicId !== void 0) {
                                                      let data6 = data5.clinicId;
                                                      const _errs17 = errors;
                                                      if (!(typeof data6 == "number" && (!(data6 % 1) && !isNaN(data6)) && isFinite(data6))) {
                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/clinicId", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/clinicId/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                        return false;
                                                      }
                                                      if (errors === _errs17) {
                                                        if (typeof data6 == "number" && isFinite(data6)) {
                                                          if (data6 > 9007199254740991 || isNaN(data6)) {
                                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/clinicId", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/clinicId/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                            return false;
                                                          } else {
                                                            if (data6 < 1 || isNaN(data6)) {
                                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/clinicId", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/clinicId/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                              return false;
                                                            }
                                                          }
                                                        }
                                                      }
                                                      var valid4 = _errs17 === errors;
                                                    } else {
                                                      var valid4 = true;
                                                    }
                                                    if (valid4) {
                                                      if (data5.slug !== void 0) {
                                                        let data7 = data5.slug;
                                                        const _errs19 = errors;
                                                        if (errors === _errs19) {
                                                          if (typeof data7 === "string") {
                                                            if (!pattern2.test(data7)) {
                                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/slug", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/slug/pattern", keyword: "pattern", params: { pattern: "^clinic-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$" }, message: 'must match pattern "^clinic-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$"' }];
                                                              return false;
                                                            }
                                                          } else {
                                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/slug", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/slug/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                            return false;
                                                          }
                                                        }
                                                        var valid4 = _errs19 === errors;
                                                      } else {
                                                        var valid4 = true;
                                                      }
                                                      if (valid4) {
                                                        if (data5.name !== void 0) {
                                                          let data8 = data5.name;
                                                          const _errs21 = errors;
                                                          if (errors === _errs21) {
                                                            if (typeof data8 === "string") {
                                                              if (func4(data8) > 100) {
                                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/name", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/name/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                                                return false;
                                                              } else {
                                                                if (func4(data8) < 2) {
                                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/name", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/name/minLength", keyword: "minLength", params: { limit: 2 }, message: "must NOT have fewer than 2 characters" }];
                                                                  return false;
                                                                }
                                                              }
                                                            } else {
                                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/name", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                              return false;
                                                            }
                                                          }
                                                          var valid4 = _errs21 === errors;
                                                        } else {
                                                          var valid4 = true;
                                                        }
                                                        if (valid4) {
                                                          if (data5.nameAr !== void 0) {
                                                            let data9 = data5.nameAr;
                                                            const _errs23 = errors;
                                                            if (errors === _errs23) {
                                                              if (typeof data9 === "string") {
                                                                if (func4(data9) > 100) {
                                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/nameAr", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/nameAr/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                                                  return false;
                                                                }
                                                              } else {
                                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/nameAr", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/nameAr/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                return false;
                                                              }
                                                            }
                                                            var valid4 = _errs23 === errors;
                                                          } else {
                                                            var valid4 = true;
                                                          }
                                                          if (valid4) {
                                                            if (data5.location !== void 0) {
                                                              let data10 = data5.location;
                                                              const _errs25 = errors;
                                                              if (errors === _errs25) {
                                                                if (typeof data10 === "string") {
                                                                  if (func4(data10) > 160) {
                                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/location", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/location/maxLength", keyword: "maxLength", params: { limit: 160 }, message: "must NOT have more than 160 characters" }];
                                                                    return false;
                                                                  } else {
                                                                    if (func4(data10) < 2) {
                                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/location", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/location/minLength", keyword: "minLength", params: { limit: 2 }, message: "must NOT have fewer than 2 characters" }];
                                                                      return false;
                                                                    }
                                                                  }
                                                                } else {
                                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/location", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/location/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                  return false;
                                                                }
                                                              }
                                                              var valid4 = _errs25 === errors;
                                                            } else {
                                                              var valid4 = true;
                                                            }
                                                            if (valid4) {
                                                              if (data5.locationAr !== void 0) {
                                                                let data11 = data5.locationAr;
                                                                const _errs27 = errors;
                                                                if (errors === _errs27) {
                                                                  if (typeof data11 === "string") {
                                                                    if (func4(data11) > 160) {
                                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/locationAr", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/locationAr/maxLength", keyword: "maxLength", params: { limit: 160 }, message: "must NOT have more than 160 characters" }];
                                                                      return false;
                                                                    }
                                                                  } else {
                                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/locationAr", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/locationAr/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                    return false;
                                                                  }
                                                                }
                                                                var valid4 = _errs27 === errors;
                                                              } else {
                                                                var valid4 = true;
                                                              }
                                                              if (valid4) {
                                                                if (data5.publicPhone !== void 0) {
                                                                  let data12 = data5.publicPhone;
                                                                  const _errs29 = errors;
                                                                  if (errors === _errs29) {
                                                                    if (typeof data12 === "string") {
                                                                      if (func4(data12) > 30) {
                                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/publicPhone", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/publicPhone/maxLength", keyword: "maxLength", params: { limit: 30 }, message: "must NOT have more than 30 characters" }];
                                                                        return false;
                                                                      } else {
                                                                        if (!pattern3.test(data12)) {
                                                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/publicPhone", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/publicPhone/pattern", keyword: "pattern", params: { pattern: "^[0-9+() .-]*$" }, message: 'must match pattern "^[0-9+() .-]*$"' }];
                                                                          return false;
                                                                        }
                                                                      }
                                                                    } else {
                                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/publicPhone", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/publicPhone/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                      return false;
                                                                    }
                                                                  }
                                                                  var valid4 = _errs29 === errors;
                                                                } else {
                                                                  var valid4 = true;
                                                                }
                                                                if (valid4) {
                                                                  if (data5.publicEmail !== void 0) {
                                                                    let data13 = data5.publicEmail;
                                                                    const _errs31 = errors;
                                                                    if (errors === _errs31) {
                                                                      if (typeof data13 === "string") {
                                                                        if (func4(data13) > 254) {
                                                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/publicEmail", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/publicEmail/maxLength", keyword: "maxLength", params: { limit: 254 }, message: "must NOT have more than 254 characters" }];
                                                                          return false;
                                                                        } else {
                                                                          if (!pattern4.test(data13)) {
                                                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/publicEmail", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/publicEmail/pattern", keyword: "pattern", params: { pattern: "^(?:$|[^\\s@]+@(?=[^\\s@].*\\.[^\\s@])[^\\s@]+)$" }, message: 'must match pattern "^(?:$|[^\\s@]+@(?=[^\\s@].*\\.[^\\s@])[^\\s@]+)$"' }];
                                                                            return false;
                                                                          }
                                                                        }
                                                                      } else {
                                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/publicEmail", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/publicEmail/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                        return false;
                                                                      }
                                                                    }
                                                                    var valid4 = _errs31 === errors;
                                                                  } else {
                                                                    var valid4 = true;
                                                                  }
                                                                  if (valid4) {
                                                                    if (data5.timezone !== void 0) {
                                                                      let data14 = data5.timezone;
                                                                      const _errs33 = errors;
                                                                      if (errors === _errs33) {
                                                                        if (typeof data14 === "string") {
                                                                          if (func4(data14) > 100) {
                                                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/timezone", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/timezone/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                                                            return false;
                                                                          } else {
                                                                            if (func4(data14) < 1) {
                                                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/timezone", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/timezone/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                                              return false;
                                                                            }
                                                                          }
                                                                        } else {
                                                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/timezone", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/timezone/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                          return false;
                                                                        }
                                                                      }
                                                                      var valid4 = _errs33 === errors;
                                                                    } else {
                                                                      var valid4 = true;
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
                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                                return false;
                                              }
                                            }
                                            var valid3 = _errs14 === errors;
                                          } else {
                                            var valid3 = true;
                                          }
                                          if (valid3) {
                                            if (data2.practitioner !== void 0) {
                                              let data15 = data2.practitioner;
                                              const _errs35 = errors;
                                              if (errors === _errs35) {
                                                if (data15 && typeof data15 == "object" && !Array.isArray(data15)) {
                                                  let missing4;
                                                  if (data15.publicName === void 0 && (missing4 = "publicName") || data15.publicNameAr === void 0 && (missing4 = "publicNameAr")) {
                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/practitioner", schemaPath: "#/properties/appointments/items/properties/appointment/properties/practitioner/required", keyword: "required", params: { missingProperty: missing4 }, message: "must have required property '" + missing4 + "'" }];
                                                    return false;
                                                  } else {
                                                    const _errs37 = errors;
                                                    for (const key4 in data15) {
                                                      if (!(key4 === "publicName" || key4 === "publicNameAr")) {
                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/practitioner", schemaPath: "#/properties/appointments/items/properties/appointment/properties/practitioner/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key4 }, message: "must NOT have additional properties" }];
                                                        return false;
                                                        break;
                                                      }
                                                    }
                                                    if (_errs37 === errors) {
                                                      if (data15.publicName !== void 0) {
                                                        let data16 = data15.publicName;
                                                        const _errs38 = errors;
                                                        if (errors === _errs38) {
                                                          if (typeof data16 === "string") {
                                                            if (func4(data16) > 100) {
                                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/practitioner/publicName", schemaPath: "#/properties/appointments/items/properties/appointment/properties/practitioner/properties/publicName/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                                              return false;
                                                            } else {
                                                              if (func4(data16) < 2) {
                                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/practitioner/publicName", schemaPath: "#/properties/appointments/items/properties/appointment/properties/practitioner/properties/publicName/minLength", keyword: "minLength", params: { limit: 2 }, message: "must NOT have fewer than 2 characters" }];
                                                                return false;
                                                              }
                                                            }
                                                          } else {
                                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/practitioner/publicName", schemaPath: "#/properties/appointments/items/properties/appointment/properties/practitioner/properties/publicName/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                            return false;
                                                          }
                                                        }
                                                        var valid5 = _errs38 === errors;
                                                      } else {
                                                        var valid5 = true;
                                                      }
                                                      if (valid5) {
                                                        if (data15.publicNameAr !== void 0) {
                                                          let data17 = data15.publicNameAr;
                                                          const _errs40 = errors;
                                                          if (errors === _errs40) {
                                                            if (typeof data17 === "string") {
                                                              if (func4(data17) > 100) {
                                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/practitioner/publicNameAr", schemaPath: "#/properties/appointments/items/properties/appointment/properties/practitioner/properties/publicNameAr/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                                                return false;
                                                              }
                                                            } else {
                                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/practitioner/publicNameAr", schemaPath: "#/properties/appointments/items/properties/appointment/properties/practitioner/properties/publicNameAr/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                              return false;
                                                            }
                                                          }
                                                          var valid5 = _errs40 === errors;
                                                        } else {
                                                          var valid5 = true;
                                                        }
                                                      }
                                                    }
                                                  }
                                                } else {
                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/practitioner", schemaPath: "#/properties/appointments/items/properties/appointment/properties/practitioner/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                                  return false;
                                                }
                                              }
                                              var valid3 = _errs35 === errors;
                                            } else {
                                              var valid3 = true;
                                            }
                                            if (valid3) {
                                              if (data2.startsAt !== void 0) {
                                                let data18 = data2.startsAt;
                                                const _errs42 = errors;
                                                if (!(typeof data18 == "number" && (!(data18 % 1) && !isNaN(data18)) && isFinite(data18))) {
                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/startsAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/startsAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                  return false;
                                                }
                                                if (errors === _errs42) {
                                                  if (typeof data18 == "number" && isFinite(data18)) {
                                                    if (data18 > 9007199254740991 || isNaN(data18)) {
                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/startsAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/startsAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                      return false;
                                                    } else {
                                                      if (data18 < 1 || isNaN(data18)) {
                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/startsAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/startsAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                        return false;
                                                      }
                                                    }
                                                  }
                                                }
                                                var valid3 = _errs42 === errors;
                                              } else {
                                                var valid3 = true;
                                              }
                                              if (valid3) {
                                                if (data2.endsAt !== void 0) {
                                                  let data19 = data2.endsAt;
                                                  const _errs44 = errors;
                                                  if (!(typeof data19 == "number" && (!(data19 % 1) && !isNaN(data19)) && isFinite(data19))) {
                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/endsAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/endsAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                    return false;
                                                  }
                                                  if (errors === _errs44) {
                                                    if (typeof data19 == "number" && isFinite(data19)) {
                                                      if (data19 > 9007199254740991 || isNaN(data19)) {
                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/endsAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/endsAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                        return false;
                                                      } else {
                                                        if (data19 < 1 || isNaN(data19)) {
                                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/endsAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/endsAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                          return false;
                                                        }
                                                      }
                                                    }
                                                  }
                                                  var valid3 = _errs44 === errors;
                                                } else {
                                                  var valid3 = true;
                                                }
                                                if (valid3) {
                                                  if (data2.kind !== void 0) {
                                                    let data20 = data2.kind;
                                                    const _errs46 = errors;
                                                    if (typeof data20 !== "string") {
                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/kind", schemaPath: "#/properties/appointments/items/properties/appointment/properties/kind/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                      return false;
                                                    }
                                                    if (!(data20 === "clinic" || data20 === "video")) {
                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/kind", schemaPath: "#/properties/appointments/items/properties/appointment/properties/kind/enum", keyword: "enum", params: { allowedValues: schema11.properties.appointments.items.properties.appointment.properties.kind.enum }, message: "must be equal to one of the allowed values" }];
                                                      return false;
                                                    }
                                                    var valid3 = _errs46 === errors;
                                                  } else {
                                                    var valid3 = true;
                                                  }
                                                  if (valid3) {
                                                    if (data2.status !== void 0) {
                                                      let data21 = data2.status;
                                                      const _errs48 = errors;
                                                      if (typeof data21 !== "string") {
                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/status", schemaPath: "#/properties/appointments/items/properties/appointment/properties/status/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                        return false;
                                                      }
                                                      if (!(data21 === "scheduled" || data21 === "checked_in" || data21 === "in_consultation" || data21 === "completed" || data21 === "cancelled" || data21 === "no_show")) {
                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/status", schemaPath: "#/properties/appointments/items/properties/appointment/properties/status/enum", keyword: "enum", params: { allowedValues: schema11.properties.appointments.items.properties.appointment.properties.status.enum }, message: "must be equal to one of the allowed values" }];
                                                        return false;
                                                      }
                                                      var valid3 = _errs48 === errors;
                                                    } else {
                                                      var valid3 = true;
                                                    }
                                                    if (valid3) {
                                                      if (data2.arrivalRequestedAt !== void 0) {
                                                        let data22 = data2.arrivalRequestedAt;
                                                        const _errs50 = errors;
                                                        if (!(typeof data22 == "number" && (!(data22 % 1) && !isNaN(data22)) && isFinite(data22)) && data22 !== null) {
                                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/arrivalRequestedAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/arrivalRequestedAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                          return false;
                                                        }
                                                        if (errors === _errs50) {
                                                          if (typeof data22 == "number" && isFinite(data22)) {
                                                            if (data22 > 9007199254740991 || isNaN(data22)) {
                                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/arrivalRequestedAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/arrivalRequestedAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                              return false;
                                                            } else {
                                                              if (data22 < 1 || isNaN(data22)) {
                                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/arrivalRequestedAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/arrivalRequestedAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                                return false;
                                                              }
                                                            }
                                                          }
                                                        }
                                                        var valid3 = _errs50 === errors;
                                                      } else {
                                                        var valid3 = true;
                                                      }
                                                      if (valid3) {
                                                        if (data2.checkedInAt !== void 0) {
                                                          let data23 = data2.checkedInAt;
                                                          const _errs53 = errors;
                                                          if (!(typeof data23 == "number" && (!(data23 % 1) && !isNaN(data23)) && isFinite(data23)) && data23 !== null) {
                                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/checkedInAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/checkedInAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                            return false;
                                                          }
                                                          if (errors === _errs53) {
                                                            if (typeof data23 == "number" && isFinite(data23)) {
                                                              if (data23 > 9007199254740991 || isNaN(data23)) {
                                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/checkedInAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/checkedInAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                                return false;
                                                              } else {
                                                                if (data23 < 1 || isNaN(data23)) {
                                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/checkedInAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/checkedInAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                                  return false;
                                                                }
                                                              }
                                                            }
                                                          }
                                                          var valid3 = _errs53 === errors;
                                                        } else {
                                                          var valid3 = true;
                                                        }
                                                        if (valid3) {
                                                          if (data2.practitionerAvailable !== void 0) {
                                                            const _errs56 = errors;
                                                            if (typeof data2.practitionerAvailable !== "boolean") {
                                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/practitionerAvailable", schemaPath: "#/properties/appointments/items/properties/appointment/properties/practitionerAvailable/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                                              return false;
                                                            }
                                                            var valid3 = _errs56 === errors;
                                                          } else {
                                                            var valid3 = true;
                                                          }
                                                          if (valid3) {
                                                            if (data2.bookingConfirmedAt !== void 0) {
                                                              let data25 = data2.bookingConfirmedAt;
                                                              const _errs58 = errors;
                                                              if (!(typeof data25 == "number" && (!(data25 % 1) && !isNaN(data25)) && isFinite(data25)) && data25 !== null) {
                                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/bookingConfirmedAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/bookingConfirmedAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                                return false;
                                                              }
                                                              if (errors === _errs58) {
                                                                if (typeof data25 == "number" && isFinite(data25)) {
                                                                  if (data25 > 9007199254740991 || isNaN(data25)) {
                                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/bookingConfirmedAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/bookingConfirmedAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                                    return false;
                                                                  } else {
                                                                    if (data25 < 1 || isNaN(data25)) {
                                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/bookingConfirmedAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/bookingConfirmedAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                                      return false;
                                                                    }
                                                                  }
                                                                }
                                                              }
                                                              var valid3 = _errs58 === errors;
                                                            } else {
                                                              var valid3 = true;
                                                            }
                                                            if (valid3) {
                                                              if (data2.cancellation !== void 0) {
                                                                let data26 = data2.cancellation;
                                                                const _errs61 = errors;
                                                                if (errors === _errs61) {
                                                                  if (data26 && typeof data26 == "object" && !Array.isArray(data26)) {
                                                                    let missing5;
                                                                    if (data26.reason === void 0 && (missing5 = "reason") || data26.at === void 0 && (missing5 = "at") || data26.phoneFollowUpRequired === void 0 && (missing5 = "phoneFollowUpRequired")) {
                                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/cancellation", schemaPath: "#/properties/appointments/items/properties/appointment/properties/cancellation/required", keyword: "required", params: { missingProperty: missing5 }, message: "must have required property '" + missing5 + "'" }];
                                                                      return false;
                                                                    } else {
                                                                      const _errs63 = errors;
                                                                      for (const key5 in data26) {
                                                                        if (!(key5 === "reason" || key5 === "at" || key5 === "phoneFollowUpRequired")) {
                                                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/cancellation", schemaPath: "#/properties/appointments/items/properties/appointment/properties/cancellation/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key5 }, message: "must NOT have additional properties" }];
                                                                          return false;
                                                                          break;
                                                                        }
                                                                      }
                                                                      if (_errs63 === errors) {
                                                                        if (data26.reason !== void 0) {
                                                                          let data27 = data26.reason;
                                                                          const _errs64 = errors;
                                                                          if (typeof data27 !== "string") {
                                                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/cancellation/reason", schemaPath: "#/properties/appointments/items/properties/appointment/properties/cancellation/properties/reason/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                            return false;
                                                                          }
                                                                          if (!(data27 === "clinic_rejected" || data27 === "slot_reassigned")) {
                                                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/cancellation/reason", schemaPath: "#/properties/appointments/items/properties/appointment/properties/cancellation/properties/reason/enum", keyword: "enum", params: { allowedValues: schema11.properties.appointments.items.properties.appointment.properties.cancellation.properties.reason.enum }, message: "must be equal to one of the allowed values" }];
                                                                            return false;
                                                                          }
                                                                          var valid6 = _errs64 === errors;
                                                                        } else {
                                                                          var valid6 = true;
                                                                        }
                                                                        if (valid6) {
                                                                          if (data26.at !== void 0) {
                                                                            let data28 = data26.at;
                                                                            const _errs66 = errors;
                                                                            if (!(typeof data28 == "number" && (!(data28 % 1) && !isNaN(data28)) && isFinite(data28))) {
                                                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/cancellation/at", schemaPath: "#/properties/appointments/items/properties/appointment/properties/cancellation/properties/at/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                                              return false;
                                                                            }
                                                                            if (errors === _errs66) {
                                                                              if (typeof data28 == "number" && isFinite(data28)) {
                                                                                if (data28 > 9007199254740991 || isNaN(data28)) {
                                                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/cancellation/at", schemaPath: "#/properties/appointments/items/properties/appointment/properties/cancellation/properties/at/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                                                  return false;
                                                                                } else {
                                                                                  if (data28 < 1 || isNaN(data28)) {
                                                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/cancellation/at", schemaPath: "#/properties/appointments/items/properties/appointment/properties/cancellation/properties/at/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                                                    return false;
                                                                                  }
                                                                                }
                                                                              }
                                                                            }
                                                                            var valid6 = _errs66 === errors;
                                                                          } else {
                                                                            var valid6 = true;
                                                                          }
                                                                          if (valid6) {
                                                                            if (data26.phoneFollowUpRequired !== void 0) {
                                                                              const _errs68 = errors;
                                                                              if (typeof data26.phoneFollowUpRequired !== "boolean") {
                                                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/cancellation/phoneFollowUpRequired", schemaPath: "#/properties/appointments/items/properties/appointment/properties/cancellation/properties/phoneFollowUpRequired/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                                                                return false;
                                                                              }
                                                                              var valid6 = _errs68 === errors;
                                                                            } else {
                                                                              var valid6 = true;
                                                                            }
                                                                          }
                                                                        }
                                                                      }
                                                                    }
                                                                  } else {
                                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/cancellation", schemaPath: "#/properties/appointments/items/properties/appointment/properties/cancellation/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                                                    return false;
                                                                  }
                                                                }
                                                                var valid3 = _errs61 === errors;
                                                              } else {
                                                                var valid3 = true;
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
                                      }
                                    }
                                  }
                                } else {
                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment", schemaPath: "#/properties/appointments/items/properties/appointment/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                  return false;
                                }
                              }
                              var valid2 = _errs7 === errors;
                            } else {
                              var valid2 = true;
                            }
                            if (valid2) {
                              if (data1.patient !== void 0) {
                                let data30 = data1.patient;
                                const _errs70 = errors;
                                if (errors === _errs70) {
                                  if (data30 && typeof data30 == "object" && !Array.isArray(data30)) {
                                    let missing6;
                                    if (data30.name === void 0 && (missing6 = "name") || data30.email === void 0 && (missing6 = "email") || data30.phone === void 0 && (missing6 = "phone")) {
                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/patient", schemaPath: "#/properties/appointments/items/properties/patient/required", keyword: "required", params: { missingProperty: missing6 }, message: "must have required property '" + missing6 + "'" }];
                                      return false;
                                    } else {
                                      const _errs72 = errors;
                                      for (const key6 in data30) {
                                        if (!(key6 === "name" || key6 === "email" || key6 === "phone")) {
                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/patient", schemaPath: "#/properties/appointments/items/properties/patient/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key6 }, message: "must NOT have additional properties" }];
                                          return false;
                                          break;
                                        }
                                      }
                                      if (_errs72 === errors) {
                                        if (data30.name !== void 0) {
                                          let data31 = data30.name;
                                          const _errs73 = errors;
                                          if (errors === _errs73) {
                                            if (typeof data31 === "string") {
                                              if (func4(data31) > 100) {
                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/patient/name", schemaPath: "#/properties/appointments/items/properties/patient/properties/name/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                                return false;
                                              }
                                            } else {
                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/patient/name", schemaPath: "#/properties/appointments/items/properties/patient/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                              return false;
                                            }
                                          }
                                          var valid7 = _errs73 === errors;
                                        } else {
                                          var valid7 = true;
                                        }
                                        if (valid7) {
                                          if (data30.email !== void 0) {
                                            let data32 = data30.email;
                                            const _errs75 = errors;
                                            if (errors === _errs75) {
                                              if (typeof data32 === "string") {
                                                if (func4(data32) > 254) {
                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/patient/email", schemaPath: "#/properties/appointments/items/properties/patient/properties/email/maxLength", keyword: "maxLength", params: { limit: 254 }, message: "must NOT have more than 254 characters" }];
                                                  return false;
                                                } else {
                                                  if (func4(data32) < 3) {
                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/patient/email", schemaPath: "#/properties/appointments/items/properties/patient/properties/email/minLength", keyword: "minLength", params: { limit: 3 }, message: "must NOT have fewer than 3 characters" }];
                                                    return false;
                                                  } else {
                                                    if (!pattern5.test(data32)) {
                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/patient/email", schemaPath: "#/properties/appointments/items/properties/patient/properties/email/pattern", keyword: "pattern", params: { pattern: "^[^\\s@<>]+@(?=[^\\s@<>].*\\.[^\\s@<>])[^\\s@<>]+$" }, message: 'must match pattern "^[^\\s@<>]+@(?=[^\\s@<>].*\\.[^\\s@<>])[^\\s@<>]+$"' }];
                                                      return false;
                                                    }
                                                  }
                                                }
                                              } else {
                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/patient/email", schemaPath: "#/properties/appointments/items/properties/patient/properties/email/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                return false;
                                              }
                                            }
                                            var valid7 = _errs75 === errors;
                                          } else {
                                            var valid7 = true;
                                          }
                                          if (valid7) {
                                            if (data30.phone !== void 0) {
                                              let data33 = data30.phone;
                                              const _errs77 = errors;
                                              if (errors === _errs77) {
                                                if (typeof data33 === "string") {
                                                  if (func4(data33) > 30) {
                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/patient/phone", schemaPath: "#/properties/appointments/items/properties/patient/properties/phone/maxLength", keyword: "maxLength", params: { limit: 30 }, message: "must NOT have more than 30 characters" }];
                                                    return false;
                                                  } else {
                                                    if (!pattern3.test(data33)) {
                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/patient/phone", schemaPath: "#/properties/appointments/items/properties/patient/properties/phone/pattern", keyword: "pattern", params: { pattern: "^[0-9+() .-]*$" }, message: 'must match pattern "^[0-9+() .-]*$"' }];
                                                      return false;
                                                    }
                                                  }
                                                } else {
                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/patient/phone", schemaPath: "#/properties/appointments/items/properties/patient/properties/phone/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                  return false;
                                                }
                                              }
                                              var valid7 = _errs77 === errors;
                                            } else {
                                              var valid7 = true;
                                            }
                                          }
                                        }
                                      }
                                    }
                                  } else {
                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/patient", schemaPath: "#/properties/appointments/items/properties/patient/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                    return false;
                                  }
                                }
                                var valid2 = _errs70 === errors;
                              } else {
                                var valid2 = true;
                              }
                              if (valid2) {
                                if (data1.canManageConsultation !== void 0) {
                                  const _errs79 = errors;
                                  if (typeof data1.canManageConsultation !== "boolean") {
                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/canManageConsultation", schemaPath: "#/properties/appointments/items/properties/canManageConsultation/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                    return false;
                                  }
                                  var valid2 = _errs79 === errors;
                                } else {
                                  var valid2 = true;
                                }
                                if (valid2) {
                                  if (data1.canConfirmBooking !== void 0) {
                                    const _errs81 = errors;
                                    if (typeof data1.canConfirmBooking !== "boolean") {
                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/canConfirmBooking", schemaPath: "#/properties/appointments/items/properties/canConfirmBooking/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                      return false;
                                    }
                                    var valid2 = _errs81 === errors;
                                  } else {
                                    var valid2 = true;
                                  }
                                  if (valid2) {
                                    if (data1.canRejectBooking !== void 0) {
                                      const _errs83 = errors;
                                      if (typeof data1.canRejectBooking !== "boolean") {
                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/canRejectBooking", schemaPath: "#/properties/appointments/items/properties/canRejectBooking/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                        return false;
                                      }
                                      var valid2 = _errs83 === errors;
                                    } else {
                                      var valid2 = true;
                                    }
                                    if (valid2) {
                                      if (data1.queueRank !== void 0) {
                                        let data37 = data1.queueRank;
                                        const _errs85 = errors;
                                        if (!(typeof data37 == "number" && (!(data37 % 1) && !isNaN(data37)) && isFinite(data37)) && data37 !== null) {
                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/queueRank", schemaPath: "#/properties/appointments/items/properties/queueRank/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                          return false;
                                        }
                                        if (errors === _errs85) {
                                          if (typeof data37 == "number" && isFinite(data37)) {
                                            if (data37 > 9007199254740991 || isNaN(data37)) {
                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/queueRank", schemaPath: "#/properties/appointments/items/properties/queueRank/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                              return false;
                                            } else {
                                              if (data37 < -9007199254740991 || isNaN(data37)) {
                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/queueRank", schemaPath: "#/properties/appointments/items/properties/queueRank/minimum", keyword: "minimum", params: { comparison: ">=", limit: -9007199254740991 }, message: "must be >= -9007199254740991" }];
                                                return false;
                                              }
                                            }
                                          }
                                        }
                                        var valid2 = _errs85 === errors;
                                      } else {
                                        var valid2 = true;
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      } else {
                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0, schemaPath: "#/properties/appointments/items/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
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
                validate10.errors = [{ instancePath: instancePath + "/appointments", schemaPath: "#/properties/appointments/type", keyword: "type", params: { type: "array" }, message: "must be array" }];
                return false;
              }
            }
            var valid0 = _errs2 === errors;
          } else {
            var valid0 = true;
          }
          if (valid0) {
            if (data.officeAppointments !== void 0) {
              let data38 = data.officeAppointments;
              const _errs88 = errors;
              if (errors === _errs88) {
                if (Array.isArray(data38)) {
                  if (data38.length > 50) {
                    validate10.errors = [{ instancePath: instancePath + "/officeAppointments", schemaPath: "#/properties/officeAppointments/maxItems", keyword: "maxItems", params: { limit: 50 }, message: "must NOT have more than 50 items" }];
                    return false;
                  } else {
                    var valid8 = true;
                    const len1 = data38.length;
                    for (let i1 = 0; i1 < len1; i1++) {
                      let data39 = data38[i1];
                      const _errs90 = errors;
                      if (errors === _errs90) {
                        if (data39 && typeof data39 == "object" && !Array.isArray(data39)) {
                          let missing7;
                          if (data39.id === void 0 && (missing7 = "id") || data39.clinicId === void 0 && (missing7 = "clinicId") || data39.slotId === void 0 && (missing7 = "slotId") || data39.source === void 0 && (missing7 = "source") || data39.contact === void 0 && (missing7 = "contact") || data39.practitioner === void 0 && (missing7 = "practitioner") || data39.startsAt === void 0 && (missing7 = "startsAt") || data39.endsAt === void 0 && (missing7 = "endsAt") || data39.timezone === void 0 && (missing7 = "timezone") || data39.status === void 0 && (missing7 = "status") || data39.bookingConfirmedAt === void 0 && (missing7 = "bookingConfirmedAt") || data39.checkedInAt === void 0 && (missing7 = "checkedInAt") || data39.canManageConsultation === void 0 && (missing7 = "canManageConsultation")) {
                            validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1, schemaPath: "#/properties/officeAppointments/items/required", keyword: "required", params: { missingProperty: missing7 }, message: "must have required property '" + missing7 + "'" }];
                            return false;
                          } else {
                            const _errs92 = errors;
                            for (const key7 in data39) {
                              if (!func2.call(schema11.properties.officeAppointments.items.properties, key7)) {
                                validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1, schemaPath: "#/properties/officeAppointments/items/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key7 }, message: "must NOT have additional properties" }];
                                return false;
                                break;
                              }
                            }
                            if (_errs92 === errors) {
                              if (data39.id !== void 0) {
                                let data40 = data39.id;
                                const _errs93 = errors;
                                if (errors === _errs93) {
                                  if (typeof data40 === "string") {
                                    if (!pattern0.test(data40)) {
                                      validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/id", schemaPath: "#/properties/officeAppointments/items/properties/id/pattern", keyword: "pattern", params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, message: 'must match pattern "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$"' }];
                                      return false;
                                    }
                                  } else {
                                    validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/id", schemaPath: "#/properties/officeAppointments/items/properties/id/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                    return false;
                                  }
                                }
                                var valid9 = _errs93 === errors;
                              } else {
                                var valid9 = true;
                              }
                              if (valid9) {
                                if (data39.clinicId !== void 0) {
                                  let data41 = data39.clinicId;
                                  const _errs95 = errors;
                                  if (!(typeof data41 == "number" && (!(data41 % 1) && !isNaN(data41)) && isFinite(data41))) {
                                    validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/clinicId", schemaPath: "#/properties/officeAppointments/items/properties/clinicId/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                    return false;
                                  }
                                  if (errors === _errs95) {
                                    if (typeof data41 == "number" && isFinite(data41)) {
                                      if (data41 > 9007199254740991 || isNaN(data41)) {
                                        validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/clinicId", schemaPath: "#/properties/officeAppointments/items/properties/clinicId/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                        return false;
                                      } else {
                                        if (data41 < 1 || isNaN(data41)) {
                                          validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/clinicId", schemaPath: "#/properties/officeAppointments/items/properties/clinicId/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                          return false;
                                        }
                                      }
                                    }
                                  }
                                  var valid9 = _errs95 === errors;
                                } else {
                                  var valid9 = true;
                                }
                                if (valid9) {
                                  if (data39.slotId !== void 0) {
                                    let data42 = data39.slotId;
                                    const _errs97 = errors;
                                    if (errors === _errs97) {
                                      if (typeof data42 === "string") {
                                        if (!pattern0.test(data42)) {
                                          validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/slotId", schemaPath: "#/properties/officeAppointments/items/properties/slotId/pattern", keyword: "pattern", params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, message: 'must match pattern "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$"' }];
                                          return false;
                                        }
                                      } else {
                                        validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/slotId", schemaPath: "#/properties/officeAppointments/items/properties/slotId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                        return false;
                                      }
                                    }
                                    var valid9 = _errs97 === errors;
                                  } else {
                                    var valid9 = true;
                                  }
                                  if (valid9) {
                                    if (data39.source !== void 0) {
                                      let data43 = data39.source;
                                      const _errs99 = errors;
                                      if (typeof data43 !== "string") {
                                        validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/source", schemaPath: "#/properties/officeAppointments/items/properties/source/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                        return false;
                                      }
                                      if (!(data43 === "office" || data43 === "walk_in")) {
                                        validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/source", schemaPath: "#/properties/officeAppointments/items/properties/source/enum", keyword: "enum", params: { allowedValues: schema11.properties.officeAppointments.items.properties.source.enum }, message: "must be equal to one of the allowed values" }];
                                        return false;
                                      }
                                      var valid9 = _errs99 === errors;
                                    } else {
                                      var valid9 = true;
                                    }
                                    if (valid9) {
                                      if (data39.contact !== void 0) {
                                        let data44 = data39.contact;
                                        const _errs101 = errors;
                                        if (errors === _errs101) {
                                          if (data44 && typeof data44 == "object" && !Array.isArray(data44)) {
                                            let missing8;
                                            if (data44.name === void 0 && (missing8 = "name") || data44.phone === void 0 && (missing8 = "phone")) {
                                              validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/contact", schemaPath: "#/properties/officeAppointments/items/properties/contact/required", keyword: "required", params: { missingProperty: missing8 }, message: "must have required property '" + missing8 + "'" }];
                                              return false;
                                            } else {
                                              const _errs103 = errors;
                                              for (const key8 in data44) {
                                                if (!(key8 === "name" || key8 === "phone")) {
                                                  validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/contact", schemaPath: "#/properties/officeAppointments/items/properties/contact/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key8 }, message: "must NOT have additional properties" }];
                                                  return false;
                                                  break;
                                                }
                                              }
                                              if (_errs103 === errors) {
                                                if (data44.name !== void 0) {
                                                  let data45 = data44.name;
                                                  const _errs104 = errors;
                                                  if (errors === _errs104) {
                                                    if (typeof data45 === "string") {
                                                      if (func4(data45) > 100) {
                                                        validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/contact/name", schemaPath: "#/properties/officeAppointments/items/properties/contact/properties/name/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                                        return false;
                                                      } else {
                                                        if (func4(data45) < 1) {
                                                          validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/contact/name", schemaPath: "#/properties/officeAppointments/items/properties/contact/properties/name/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                          return false;
                                                        } else {
                                                          if (!pattern9.test(data45)) {
                                                            validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/contact/name", schemaPath: "#/properties/officeAppointments/items/properties/contact/properties/name/pattern", keyword: "pattern", params: { pattern: "\\S" }, message: 'must match pattern "\\S"' }];
                                                            return false;
                                                          }
                                                        }
                                                      }
                                                    } else {
                                                      validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/contact/name", schemaPath: "#/properties/officeAppointments/items/properties/contact/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                      return false;
                                                    }
                                                  }
                                                  var valid10 = _errs104 === errors;
                                                } else {
                                                  var valid10 = true;
                                                }
                                                if (valid10) {
                                                  if (data44.phone !== void 0) {
                                                    let data46 = data44.phone;
                                                    const _errs106 = errors;
                                                    if (errors === _errs106) {
                                                      if (typeof data46 === "string") {
                                                        if (func4(data46) > 16) {
                                                          validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/contact/phone", schemaPath: "#/properties/officeAppointments/items/properties/contact/properties/phone/maxLength", keyword: "maxLength", params: { limit: 16 }, message: "must NOT have more than 16 characters" }];
                                                          return false;
                                                        } else {
                                                          if (func4(data46) < 8) {
                                                            validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/contact/phone", schemaPath: "#/properties/officeAppointments/items/properties/contact/properties/phone/minLength", keyword: "minLength", params: { limit: 8 }, message: "must NOT have fewer than 8 characters" }];
                                                            return false;
                                                          } else {
                                                            if (!pattern10.test(data46)) {
                                                              validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/contact/phone", schemaPath: "#/properties/officeAppointments/items/properties/contact/properties/phone/pattern", keyword: "pattern", params: { pattern: "^\\+[1-9][0-9]{6,14}$" }, message: 'must match pattern "^\\+[1-9][0-9]{6,14}$"' }];
                                                              return false;
                                                            }
                                                          }
                                                        }
                                                      } else {
                                                        validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/contact/phone", schemaPath: "#/properties/officeAppointments/items/properties/contact/properties/phone/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                        return false;
                                                      }
                                                    }
                                                    var valid10 = _errs106 === errors;
                                                  } else {
                                                    var valid10 = true;
                                                  }
                                                }
                                              }
                                            }
                                          } else {
                                            validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/contact", schemaPath: "#/properties/officeAppointments/items/properties/contact/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                            return false;
                                          }
                                        }
                                        var valid9 = _errs101 === errors;
                                      } else {
                                        var valid9 = true;
                                      }
                                      if (valid9) {
                                        if (data39.practitioner !== void 0) {
                                          let data47 = data39.practitioner;
                                          const _errs108 = errors;
                                          if (errors === _errs108) {
                                            if (data47 && typeof data47 == "object" && !Array.isArray(data47)) {
                                              let missing9;
                                              if (data47.publicName === void 0 && (missing9 = "publicName") || data47.publicNameAr === void 0 && (missing9 = "publicNameAr")) {
                                                validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/practitioner", schemaPath: "#/properties/officeAppointments/items/properties/practitioner/required", keyword: "required", params: { missingProperty: missing9 }, message: "must have required property '" + missing9 + "'" }];
                                                return false;
                                              } else {
                                                const _errs110 = errors;
                                                for (const key9 in data47) {
                                                  if (!(key9 === "publicName" || key9 === "publicNameAr")) {
                                                    validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/practitioner", schemaPath: "#/properties/officeAppointments/items/properties/practitioner/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key9 }, message: "must NOT have additional properties" }];
                                                    return false;
                                                    break;
                                                  }
                                                }
                                                if (_errs110 === errors) {
                                                  if (data47.publicName !== void 0) {
                                                    let data48 = data47.publicName;
                                                    const _errs111 = errors;
                                                    if (errors === _errs111) {
                                                      if (typeof data48 === "string") {
                                                        if (func4(data48) > 100) {
                                                          validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/practitioner/publicName", schemaPath: "#/properties/officeAppointments/items/properties/practitioner/properties/publicName/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                                          return false;
                                                        } else {
                                                          if (func4(data48) < 2) {
                                                            validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/practitioner/publicName", schemaPath: "#/properties/officeAppointments/items/properties/practitioner/properties/publicName/minLength", keyword: "minLength", params: { limit: 2 }, message: "must NOT have fewer than 2 characters" }];
                                                            return false;
                                                          }
                                                        }
                                                      } else {
                                                        validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/practitioner/publicName", schemaPath: "#/properties/officeAppointments/items/properties/practitioner/properties/publicName/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                        return false;
                                                      }
                                                    }
                                                    var valid11 = _errs111 === errors;
                                                  } else {
                                                    var valid11 = true;
                                                  }
                                                  if (valid11) {
                                                    if (data47.publicNameAr !== void 0) {
                                                      let data49 = data47.publicNameAr;
                                                      const _errs113 = errors;
                                                      if (errors === _errs113) {
                                                        if (typeof data49 === "string") {
                                                          if (func4(data49) > 100) {
                                                            validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/practitioner/publicNameAr", schemaPath: "#/properties/officeAppointments/items/properties/practitioner/properties/publicNameAr/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                                            return false;
                                                          }
                                                        } else {
                                                          validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/practitioner/publicNameAr", schemaPath: "#/properties/officeAppointments/items/properties/practitioner/properties/publicNameAr/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                          return false;
                                                        }
                                                      }
                                                      var valid11 = _errs113 === errors;
                                                    } else {
                                                      var valid11 = true;
                                                    }
                                                  }
                                                }
                                              }
                                            } else {
                                              validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/practitioner", schemaPath: "#/properties/officeAppointments/items/properties/practitioner/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                              return false;
                                            }
                                          }
                                          var valid9 = _errs108 === errors;
                                        } else {
                                          var valid9 = true;
                                        }
                                        if (valid9) {
                                          if (data39.startsAt !== void 0) {
                                            let data50 = data39.startsAt;
                                            const _errs115 = errors;
                                            if (!(typeof data50 == "number" && (!(data50 % 1) && !isNaN(data50)) && isFinite(data50))) {
                                              validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/startsAt", schemaPath: "#/properties/officeAppointments/items/properties/startsAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                              return false;
                                            }
                                            if (errors === _errs115) {
                                              if (typeof data50 == "number" && isFinite(data50)) {
                                                if (data50 > 9007199254740991 || isNaN(data50)) {
                                                  validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/startsAt", schemaPath: "#/properties/officeAppointments/items/properties/startsAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                  return false;
                                                } else {
                                                  if (data50 < 1 || isNaN(data50)) {
                                                    validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/startsAt", schemaPath: "#/properties/officeAppointments/items/properties/startsAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                    return false;
                                                  }
                                                }
                                              }
                                            }
                                            var valid9 = _errs115 === errors;
                                          } else {
                                            var valid9 = true;
                                          }
                                          if (valid9) {
                                            if (data39.endsAt !== void 0) {
                                              let data51 = data39.endsAt;
                                              const _errs117 = errors;
                                              if (!(typeof data51 == "number" && (!(data51 % 1) && !isNaN(data51)) && isFinite(data51))) {
                                                validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/endsAt", schemaPath: "#/properties/officeAppointments/items/properties/endsAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                return false;
                                              }
                                              if (errors === _errs117) {
                                                if (typeof data51 == "number" && isFinite(data51)) {
                                                  if (data51 > 9007199254740991 || isNaN(data51)) {
                                                    validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/endsAt", schemaPath: "#/properties/officeAppointments/items/properties/endsAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                    return false;
                                                  } else {
                                                    if (data51 < 1 || isNaN(data51)) {
                                                      validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/endsAt", schemaPath: "#/properties/officeAppointments/items/properties/endsAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                      return false;
                                                    }
                                                  }
                                                }
                                              }
                                              var valid9 = _errs117 === errors;
                                            } else {
                                              var valid9 = true;
                                            }
                                            if (valid9) {
                                              if (data39.timezone !== void 0) {
                                                let data52 = data39.timezone;
                                                const _errs119 = errors;
                                                if (errors === _errs119) {
                                                  if (typeof data52 === "string") {
                                                    if (func4(data52) > 64) {
                                                      validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/timezone", schemaPath: "#/properties/officeAppointments/items/properties/timezone/maxLength", keyword: "maxLength", params: { limit: 64 }, message: "must NOT have more than 64 characters" }];
                                                      return false;
                                                    }
                                                  } else {
                                                    validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/timezone", schemaPath: "#/properties/officeAppointments/items/properties/timezone/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                    return false;
                                                  }
                                                }
                                                var valid9 = _errs119 === errors;
                                              } else {
                                                var valid9 = true;
                                              }
                                              if (valid9) {
                                                if (data39.status !== void 0) {
                                                  let data53 = data39.status;
                                                  const _errs121 = errors;
                                                  if (typeof data53 !== "string") {
                                                    validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/status", schemaPath: "#/properties/officeAppointments/items/properties/status/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                    return false;
                                                  }
                                                  if (!(data53 === "scheduled" || data53 === "checked_in" || data53 === "in_consultation" || data53 === "completed" || data53 === "cancelled" || data53 === "no_show")) {
                                                    validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/status", schemaPath: "#/properties/officeAppointments/items/properties/status/enum", keyword: "enum", params: { allowedValues: schema11.properties.officeAppointments.items.properties.status.enum }, message: "must be equal to one of the allowed values" }];
                                                    return false;
                                                  }
                                                  var valid9 = _errs121 === errors;
                                                } else {
                                                  var valid9 = true;
                                                }
                                                if (valid9) {
                                                  if (data39.bookingConfirmedAt !== void 0) {
                                                    let data54 = data39.bookingConfirmedAt;
                                                    const _errs123 = errors;
                                                    if (!(typeof data54 == "number" && (!(data54 % 1) && !isNaN(data54)) && isFinite(data54)) && data54 !== null) {
                                                      validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/bookingConfirmedAt", schemaPath: "#/properties/officeAppointments/items/properties/bookingConfirmedAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                      return false;
                                                    }
                                                    if (errors === _errs123) {
                                                      if (typeof data54 == "number" && isFinite(data54)) {
                                                        if (data54 > 9007199254740991 || isNaN(data54)) {
                                                          validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/bookingConfirmedAt", schemaPath: "#/properties/officeAppointments/items/properties/bookingConfirmedAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                          return false;
                                                        } else {
                                                          if (data54 < 1 || isNaN(data54)) {
                                                            validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/bookingConfirmedAt", schemaPath: "#/properties/officeAppointments/items/properties/bookingConfirmedAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                            return false;
                                                          }
                                                        }
                                                      }
                                                    }
                                                    var valid9 = _errs123 === errors;
                                                  } else {
                                                    var valid9 = true;
                                                  }
                                                  if (valid9) {
                                                    if (data39.checkedInAt !== void 0) {
                                                      let data55 = data39.checkedInAt;
                                                      const _errs126 = errors;
                                                      if (!(typeof data55 == "number" && (!(data55 % 1) && !isNaN(data55)) && isFinite(data55)) && data55 !== null) {
                                                        validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/checkedInAt", schemaPath: "#/properties/officeAppointments/items/properties/checkedInAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                        return false;
                                                      }
                                                      if (errors === _errs126) {
                                                        if (typeof data55 == "number" && isFinite(data55)) {
                                                          if (data55 > 9007199254740991 || isNaN(data55)) {
                                                            validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/checkedInAt", schemaPath: "#/properties/officeAppointments/items/properties/checkedInAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                            return false;
                                                          } else {
                                                            if (data55 < 1 || isNaN(data55)) {
                                                              validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/checkedInAt", schemaPath: "#/properties/officeAppointments/items/properties/checkedInAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                              return false;
                                                            }
                                                          }
                                                        }
                                                      }
                                                      var valid9 = _errs126 === errors;
                                                    } else {
                                                      var valid9 = true;
                                                    }
                                                    if (valid9) {
                                                      if (data39.queueRank !== void 0) {
                                                        let data56 = data39.queueRank;
                                                        const _errs129 = errors;
                                                        if (!(typeof data56 == "number" && (!(data56 % 1) && !isNaN(data56)) && isFinite(data56)) && data56 !== null) {
                                                          validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/queueRank", schemaPath: "#/properties/officeAppointments/items/properties/queueRank/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                          return false;
                                                        }
                                                        if (errors === _errs129) {
                                                          if (typeof data56 == "number" && isFinite(data56)) {
                                                            if (data56 > 9007199254740991 || isNaN(data56)) {
                                                              validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/queueRank", schemaPath: "#/properties/officeAppointments/items/properties/queueRank/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                              return false;
                                                            } else {
                                                              if (data56 < -9007199254740991 || isNaN(data56)) {
                                                                validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/queueRank", schemaPath: "#/properties/officeAppointments/items/properties/queueRank/minimum", keyword: "minimum", params: { comparison: ">=", limit: -9007199254740991 }, message: "must be >= -9007199254740991" }];
                                                                return false;
                                                              }
                                                            }
                                                          }
                                                        }
                                                        var valid9 = _errs129 === errors;
                                                      } else {
                                                        var valid9 = true;
                                                      }
                                                      if (valid9) {
                                                        if (data39.canManageConsultation !== void 0) {
                                                          const _errs132 = errors;
                                                          if (typeof data39.canManageConsultation !== "boolean") {
                                                            validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/canManageConsultation", schemaPath: "#/properties/officeAppointments/items/properties/canManageConsultation/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                                            return false;
                                                          }
                                                          var valid9 = _errs132 === errors;
                                                        } else {
                                                          var valid9 = true;
                                                        }
                                                        if (valid9) {
                                                          if (data39.cancellation !== void 0) {
                                                            let data58 = data39.cancellation;
                                                            const _errs134 = errors;
                                                            if (errors === _errs134) {
                                                              if (data58 && typeof data58 == "object" && !Array.isArray(data58)) {
                                                                let missing10;
                                                                if (data58.reason === void 0 && (missing10 = "reason") || data58.at === void 0 && (missing10 = "at") || data58.phoneFollowUpRequired === void 0 && (missing10 = "phoneFollowUpRequired")) {
                                                                  validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/cancellation", schemaPath: "#/properties/officeAppointments/items/properties/cancellation/required", keyword: "required", params: { missingProperty: missing10 }, message: "must have required property '" + missing10 + "'" }];
                                                                  return false;
                                                                } else {
                                                                  const _errs136 = errors;
                                                                  for (const key10 in data58) {
                                                                    if (!(key10 === "reason" || key10 === "at" || key10 === "phoneFollowUpRequired")) {
                                                                      validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/cancellation", schemaPath: "#/properties/officeAppointments/items/properties/cancellation/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key10 }, message: "must NOT have additional properties" }];
                                                                      return false;
                                                                      break;
                                                                    }
                                                                  }
                                                                  if (_errs136 === errors) {
                                                                    if (data58.reason !== void 0) {
                                                                      let data59 = data58.reason;
                                                                      const _errs137 = errors;
                                                                      if (typeof data59 !== "string") {
                                                                        validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/cancellation/reason", schemaPath: "#/properties/officeAppointments/items/properties/cancellation/properties/reason/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                        return false;
                                                                      }
                                                                      if (!(data59 === "clinic_rejected" || data59 === "slot_reassigned")) {
                                                                        validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/cancellation/reason", schemaPath: "#/properties/officeAppointments/items/properties/cancellation/properties/reason/enum", keyword: "enum", params: { allowedValues: schema11.properties.officeAppointments.items.properties.cancellation.properties.reason.enum }, message: "must be equal to one of the allowed values" }];
                                                                        return false;
                                                                      }
                                                                      var valid12 = _errs137 === errors;
                                                                    } else {
                                                                      var valid12 = true;
                                                                    }
                                                                    if (valid12) {
                                                                      if (data58.at !== void 0) {
                                                                        let data60 = data58.at;
                                                                        const _errs139 = errors;
                                                                        if (!(typeof data60 == "number" && (!(data60 % 1) && !isNaN(data60)) && isFinite(data60))) {
                                                                          validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/cancellation/at", schemaPath: "#/properties/officeAppointments/items/properties/cancellation/properties/at/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                                          return false;
                                                                        }
                                                                        if (errors === _errs139) {
                                                                          if (typeof data60 == "number" && isFinite(data60)) {
                                                                            if (data60 > 9007199254740991 || isNaN(data60)) {
                                                                              validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/cancellation/at", schemaPath: "#/properties/officeAppointments/items/properties/cancellation/properties/at/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                                              return false;
                                                                            } else {
                                                                              if (data60 < 1 || isNaN(data60)) {
                                                                                validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/cancellation/at", schemaPath: "#/properties/officeAppointments/items/properties/cancellation/properties/at/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                                                return false;
                                                                              }
                                                                            }
                                                                          }
                                                                        }
                                                                        var valid12 = _errs139 === errors;
                                                                      } else {
                                                                        var valid12 = true;
                                                                      }
                                                                      if (valid12) {
                                                                        if (data58.phoneFollowUpRequired !== void 0) {
                                                                          const _errs141 = errors;
                                                                          if (typeof data58.phoneFollowUpRequired !== "boolean") {
                                                                            validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/cancellation/phoneFollowUpRequired", schemaPath: "#/properties/officeAppointments/items/properties/cancellation/properties/phoneFollowUpRequired/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                                                            return false;
                                                                          }
                                                                          var valid12 = _errs141 === errors;
                                                                        } else {
                                                                          var valid12 = true;
                                                                        }
                                                                      }
                                                                    }
                                                                  }
                                                                }
                                                              } else {
                                                                validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1 + "/cancellation", schemaPath: "#/properties/officeAppointments/items/properties/cancellation/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                                                return false;
                                                              }
                                                            }
                                                            var valid9 = _errs134 === errors;
                                                          } else {
                                                            var valid9 = true;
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
                                  }
                                }
                              }
                            }
                          }
                        } else {
                          validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i1, schemaPath: "#/properties/officeAppointments/items/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                          return false;
                        }
                      }
                      var valid8 = _errs90 === errors;
                      if (!valid8) {
                        break;
                      }
                    }
                  }
                } else {
                  validate10.errors = [{ instancePath: instancePath + "/officeAppointments", schemaPath: "#/properties/officeAppointments/type", keyword: "type", params: { type: "array" }, message: "must be array" }];
                  return false;
                }
              }
              var valid0 = _errs88 === errors;
            } else {
              var valid0 = true;
            }
            if (valid0) {
              if (data.truncated !== void 0) {
                const _errs143 = errors;
                if (typeof data.truncated !== "boolean") {
                  validate10.errors = [{ instancePath: instancePath + "/truncated", schemaPath: "#/properties/truncated/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                  return false;
                }
                var valid0 = _errs143 === errors;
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
  clinic_booking_lookup_default as default,
  validate
};
