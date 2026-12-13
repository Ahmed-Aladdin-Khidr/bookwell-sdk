// Generated from spec/openapi.yaml. Do not edit.
// usage-batch.mjs
var validate = validate10;
var usage_batch_default = validate10;
var schema11 = { "type": "object", "additionalProperties": false, "required": ["events"], "properties": { "events": { "type": "array", "minItems": 1, "maxItems": 20, "items": { "type": "object", "additionalProperties": false, "required": ["id", "session", "event", "screen", "outcome", "duration", "platform", "device", "language", "mode"], "properties": { "id": { "type": "string", "pattern": "^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$" }, "session": { "type": "string", "description": "Random session identifier; hashed by the collector, never an account identifier.", "pattern": "^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$" }, "event": { "type": "string", "enum": ["screen_view", "action_attempt", "action_success", "action_failure", "flow_abandon", "load_complete", "app_error", "download", "install", "video_connection", "tutorial_start", "tutorial_step", "tutorial_skip", "tutorial_complete"] }, "screen": { "type": "string", "enum": ["marketing", "signin", "signup", "verification", "recovery", "profile", "clinic_setup", "staff_invite", "clinic", "booking", "queue", "appointment", "video", "downloads", "clinic_directory", "clinic_publication", "staff_team", "staff_join", "app", "clinic_availability", "platform_admin", "notifications", "clinician_integrations", "push_settings"] }, "outcome": { "type": "string", "enum": ["none", "success", "cancelled", "network", "timeout", "validation", "permission", "unavailable", "conflict", "verification_required", "unknown"] }, "duration": { "type": "integer", "minimum": 0, "maximum": 3e5 }, "platform": { "type": "string", "enum": ["web", "android", "ios"] }, "device": { "type": "string", "enum": ["mobile", "tablet", "desktop"] }, "language": { "type": "string", "enum": ["en", "ar"] }, "mode": { "type": "string", "enum": ["browser", "pwa", "native"] }, "action": { "type": "string", "enum": ["sign_in_google", "sign_in_email", "signup", "reset_password", "verify_email", "save_profile", "change_email", "delete_account", "create_clinic", "edit_clinic", "delete_clinic", "invite_staff", "accept_invite", "join_clinic", "select_clinic", "book_appointment", "request_arrival", "confirm_arrival", "start_consultation", "complete_consultation", "cancel_appointment", "request_video", "admit_video", "join_video", "leave_video", "mute_microphone", "unmute_microphone", "pause_camera", "resume_camera", "switch_language", "download_android", "install_pwa", "tutorial", "browse_clinics", "filter_clinics", "view_clinic", "load_more_clinics", "publish_clinic", "withdraw_clinic", "save_private_profile", "revoke_invite", "remove_staff", "review_invite", "sign_out", "check_verification", "browse_slots", "create_slot", "cancel_slot", "view_platform", "browse_platform_clinics", "moderate_clinic", "view_platform_audit", "view_queue", "refresh_queue", "view_notifications", "refresh_notifications", "read_notification", "open_notification", "view_calendly", "connect_calendly", "complete_calendly", "disconnect_calendly", "view_push_settings", "enable_push", "disable_push", "test_push"] }, "step": { "type": "integer", "minimum": 1, "maximum": 12 }, "campaign": { "type": "string", "description": "Optional reviewed campaign category, captured only when analytics is permitted. Never accept arbitrary UTM strings, URLs, referrers, click IDs or identity values. Absence means unattributed, not a guessed direct visit.", "enum": ["mvp_launch", "scheduled_video", "notifications", "calendly", "on_demand"] } } } } } };
var func2 = Object.prototype.hasOwnProperty;
var pattern0 = new RegExp("^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$", "u");
function validate10(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) {
  let vErrors = null;
  let errors = 0;
  if (errors === 0) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
      let missing0;
      if (data.events === void 0 && (missing0 = "events")) {
        validate10.errors = [{ instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: missing0 }, message: "must have required property '" + missing0 + "'" }];
        return false;
      } else {
        const _errs1 = errors;
        for (const key0 in data) {
          if (!(key0 === "events")) {
            validate10.errors = [{ instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" }];
            return false;
            break;
          }
        }
        if (_errs1 === errors) {
          if (data.events !== void 0) {
            let data0 = data.events;
            const _errs2 = errors;
            if (errors === _errs2) {
              if (Array.isArray(data0)) {
                if (data0.length > 20) {
                  validate10.errors = [{ instancePath: instancePath + "/events", schemaPath: "#/properties/events/maxItems", keyword: "maxItems", params: { limit: 20 }, message: "must NOT have more than 20 items" }];
                  return false;
                } else {
                  if (data0.length < 1) {
                    validate10.errors = [{ instancePath: instancePath + "/events", schemaPath: "#/properties/events/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" }];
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
                          if (data1.id === void 0 && (missing1 = "id") || data1.session === void 0 && (missing1 = "session") || data1.event === void 0 && (missing1 = "event") || data1.screen === void 0 && (missing1 = "screen") || data1.outcome === void 0 && (missing1 = "outcome") || data1.duration === void 0 && (missing1 = "duration") || data1.platform === void 0 && (missing1 = "platform") || data1.device === void 0 && (missing1 = "device") || data1.language === void 0 && (missing1 = "language") || data1.mode === void 0 && (missing1 = "mode")) {
                            validate10.errors = [{ instancePath: instancePath + "/events/" + i0, schemaPath: "#/properties/events/items/required", keyword: "required", params: { missingProperty: missing1 }, message: "must have required property '" + missing1 + "'" }];
                            return false;
                          } else {
                            const _errs6 = errors;
                            for (const key1 in data1) {
                              if (!func2.call(schema11.properties.events.items.properties, key1)) {
                                validate10.errors = [{ instancePath: instancePath + "/events/" + i0, schemaPath: "#/properties/events/items/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key1 }, message: "must NOT have additional properties" }];
                                return false;
                                break;
                              }
                            }
                            if (_errs6 === errors) {
                              if (data1.id !== void 0) {
                                let data2 = data1.id;
                                const _errs7 = errors;
                                if (errors === _errs7) {
                                  if (typeof data2 === "string") {
                                    if (!pattern0.test(data2)) {
                                      validate10.errors = [{ instancePath: instancePath + "/events/" + i0 + "/id", schemaPath: "#/properties/events/items/properties/id/pattern", keyword: "pattern", params: { pattern: "^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$" }, message: 'must match pattern "^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$"' }];
                                      return false;
                                    }
                                  } else {
                                    validate10.errors = [{ instancePath: instancePath + "/events/" + i0 + "/id", schemaPath: "#/properties/events/items/properties/id/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                    return false;
                                  }
                                }
                                var valid2 = _errs7 === errors;
                              } else {
                                var valid2 = true;
                              }
                              if (valid2) {
                                if (data1.session !== void 0) {
                                  let data3 = data1.session;
                                  const _errs9 = errors;
                                  if (errors === _errs9) {
                                    if (typeof data3 === "string") {
                                      if (!pattern0.test(data3)) {
                                        validate10.errors = [{ instancePath: instancePath + "/events/" + i0 + "/session", schemaPath: "#/properties/events/items/properties/session/pattern", keyword: "pattern", params: { pattern: "^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$" }, message: 'must match pattern "^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$"' }];
                                        return false;
                                      }
                                    } else {
                                      validate10.errors = [{ instancePath: instancePath + "/events/" + i0 + "/session", schemaPath: "#/properties/events/items/properties/session/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                      return false;
                                    }
                                  }
                                  var valid2 = _errs9 === errors;
                                } else {
                                  var valid2 = true;
                                }
                                if (valid2) {
                                  if (data1.event !== void 0) {
                                    let data4 = data1.event;
                                    const _errs11 = errors;
                                    if (typeof data4 !== "string") {
                                      validate10.errors = [{ instancePath: instancePath + "/events/" + i0 + "/event", schemaPath: "#/properties/events/items/properties/event/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                      return false;
                                    }
                                    if (!(data4 === "screen_view" || data4 === "action_attempt" || data4 === "action_success" || data4 === "action_failure" || data4 === "flow_abandon" || data4 === "load_complete" || data4 === "app_error" || data4 === "download" || data4 === "install" || data4 === "video_connection" || data4 === "tutorial_start" || data4 === "tutorial_step" || data4 === "tutorial_skip" || data4 === "tutorial_complete")) {
                                      validate10.errors = [{ instancePath: instancePath + "/events/" + i0 + "/event", schemaPath: "#/properties/events/items/properties/event/enum", keyword: "enum", params: { allowedValues: schema11.properties.events.items.properties.event.enum }, message: "must be equal to one of the allowed values" }];
                                      return false;
                                    }
                                    var valid2 = _errs11 === errors;
                                  } else {
                                    var valid2 = true;
                                  }
                                  if (valid2) {
                                    if (data1.screen !== void 0) {
                                      let data5 = data1.screen;
                                      const _errs13 = errors;
                                      if (typeof data5 !== "string") {
                                        validate10.errors = [{ instancePath: instancePath + "/events/" + i0 + "/screen", schemaPath: "#/properties/events/items/properties/screen/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                        return false;
                                      }
                                      if (!(data5 === "marketing" || data5 === "signin" || data5 === "signup" || data5 === "verification" || data5 === "recovery" || data5 === "profile" || data5 === "clinic_setup" || data5 === "staff_invite" || data5 === "clinic" || data5 === "booking" || data5 === "queue" || data5 === "appointment" || data5 === "video" || data5 === "downloads" || data5 === "clinic_directory" || data5 === "clinic_publication" || data5 === "staff_team" || data5 === "staff_join" || data5 === "app" || data5 === "clinic_availability" || data5 === "platform_admin" || data5 === "notifications" || data5 === "clinician_integrations" || data5 === "push_settings")) {
                                        validate10.errors = [{ instancePath: instancePath + "/events/" + i0 + "/screen", schemaPath: "#/properties/events/items/properties/screen/enum", keyword: "enum", params: { allowedValues: schema11.properties.events.items.properties.screen.enum }, message: "must be equal to one of the allowed values" }];
                                        return false;
                                      }
                                      var valid2 = _errs13 === errors;
                                    } else {
                                      var valid2 = true;
                                    }
                                    if (valid2) {
                                      if (data1.outcome !== void 0) {
                                        let data6 = data1.outcome;
                                        const _errs15 = errors;
                                        if (typeof data6 !== "string") {
                                          validate10.errors = [{ instancePath: instancePath + "/events/" + i0 + "/outcome", schemaPath: "#/properties/events/items/properties/outcome/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                          return false;
                                        }
                                        if (!(data6 === "none" || data6 === "success" || data6 === "cancelled" || data6 === "network" || data6 === "timeout" || data6 === "validation" || data6 === "permission" || data6 === "unavailable" || data6 === "conflict" || data6 === "verification_required" || data6 === "unknown")) {
                                          validate10.errors = [{ instancePath: instancePath + "/events/" + i0 + "/outcome", schemaPath: "#/properties/events/items/properties/outcome/enum", keyword: "enum", params: { allowedValues: schema11.properties.events.items.properties.outcome.enum }, message: "must be equal to one of the allowed values" }];
                                          return false;
                                        }
                                        var valid2 = _errs15 === errors;
                                      } else {
                                        var valid2 = true;
                                      }
                                      if (valid2) {
                                        if (data1.duration !== void 0) {
                                          let data7 = data1.duration;
                                          const _errs17 = errors;
                                          if (!(typeof data7 == "number" && (!(data7 % 1) && !isNaN(data7)) && isFinite(data7))) {
                                            validate10.errors = [{ instancePath: instancePath + "/events/" + i0 + "/duration", schemaPath: "#/properties/events/items/properties/duration/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                            return false;
                                          }
                                          if (errors === _errs17) {
                                            if (typeof data7 == "number" && isFinite(data7)) {
                                              if (data7 > 3e5 || isNaN(data7)) {
                                                validate10.errors = [{ instancePath: instancePath + "/events/" + i0 + "/duration", schemaPath: "#/properties/events/items/properties/duration/maximum", keyword: "maximum", params: { comparison: "<=", limit: 3e5 }, message: "must be <= 300000" }];
                                                return false;
                                              } else {
                                                if (data7 < 0 || isNaN(data7)) {
                                                  validate10.errors = [{ instancePath: instancePath + "/events/" + i0 + "/duration", schemaPath: "#/properties/events/items/properties/duration/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" }];
                                                  return false;
                                                }
                                              }
                                            }
                                          }
                                          var valid2 = _errs17 === errors;
                                        } else {
                                          var valid2 = true;
                                        }
                                        if (valid2) {
                                          if (data1.platform !== void 0) {
                                            let data8 = data1.platform;
                                            const _errs19 = errors;
                                            if (typeof data8 !== "string") {
                                              validate10.errors = [{ instancePath: instancePath + "/events/" + i0 + "/platform", schemaPath: "#/properties/events/items/properties/platform/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                              return false;
                                            }
                                            if (!(data8 === "web" || data8 === "android" || data8 === "ios")) {
                                              validate10.errors = [{ instancePath: instancePath + "/events/" + i0 + "/platform", schemaPath: "#/properties/events/items/properties/platform/enum", keyword: "enum", params: { allowedValues: schema11.properties.events.items.properties.platform.enum }, message: "must be equal to one of the allowed values" }];
                                              return false;
                                            }
                                            var valid2 = _errs19 === errors;
                                          } else {
                                            var valid2 = true;
                                          }
                                          if (valid2) {
                                            if (data1.device !== void 0) {
                                              let data9 = data1.device;
                                              const _errs21 = errors;
                                              if (typeof data9 !== "string") {
                                                validate10.errors = [{ instancePath: instancePath + "/events/" + i0 + "/device", schemaPath: "#/properties/events/items/properties/device/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                return false;
                                              }
                                              if (!(data9 === "mobile" || data9 === "tablet" || data9 === "desktop")) {
                                                validate10.errors = [{ instancePath: instancePath + "/events/" + i0 + "/device", schemaPath: "#/properties/events/items/properties/device/enum", keyword: "enum", params: { allowedValues: schema11.properties.events.items.properties.device.enum }, message: "must be equal to one of the allowed values" }];
                                                return false;
                                              }
                                              var valid2 = _errs21 === errors;
                                            } else {
                                              var valid2 = true;
                                            }
                                            if (valid2) {
                                              if (data1.language !== void 0) {
                                                let data10 = data1.language;
                                                const _errs23 = errors;
                                                if (typeof data10 !== "string") {
                                                  validate10.errors = [{ instancePath: instancePath + "/events/" + i0 + "/language", schemaPath: "#/properties/events/items/properties/language/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                  return false;
                                                }
                                                if (!(data10 === "en" || data10 === "ar")) {
                                                  validate10.errors = [{ instancePath: instancePath + "/events/" + i0 + "/language", schemaPath: "#/properties/events/items/properties/language/enum", keyword: "enum", params: { allowedValues: schema11.properties.events.items.properties.language.enum }, message: "must be equal to one of the allowed values" }];
                                                  return false;
                                                }
                                                var valid2 = _errs23 === errors;
                                              } else {
                                                var valid2 = true;
                                              }
                                              if (valid2) {
                                                if (data1.mode !== void 0) {
                                                  let data11 = data1.mode;
                                                  const _errs25 = errors;
                                                  if (typeof data11 !== "string") {
                                                    validate10.errors = [{ instancePath: instancePath + "/events/" + i0 + "/mode", schemaPath: "#/properties/events/items/properties/mode/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                    return false;
                                                  }
                                                  if (!(data11 === "browser" || data11 === "pwa" || data11 === "native")) {
                                                    validate10.errors = [{ instancePath: instancePath + "/events/" + i0 + "/mode", schemaPath: "#/properties/events/items/properties/mode/enum", keyword: "enum", params: { allowedValues: schema11.properties.events.items.properties.mode.enum }, message: "must be equal to one of the allowed values" }];
                                                    return false;
                                                  }
                                                  var valid2 = _errs25 === errors;
                                                } else {
                                                  var valid2 = true;
                                                }
                                                if (valid2) {
                                                  if (data1.action !== void 0) {
                                                    let data12 = data1.action;
                                                    const _errs27 = errors;
                                                    if (typeof data12 !== "string") {
                                                      validate10.errors = [{ instancePath: instancePath + "/events/" + i0 + "/action", schemaPath: "#/properties/events/items/properties/action/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                      return false;
                                                    }
                                                    if (!(data12 === "sign_in_google" || data12 === "sign_in_email" || data12 === "signup" || data12 === "reset_password" || data12 === "verify_email" || data12 === "save_profile" || data12 === "change_email" || data12 === "delete_account" || data12 === "create_clinic" || data12 === "edit_clinic" || data12 === "delete_clinic" || data12 === "invite_staff" || data12 === "accept_invite" || data12 === "join_clinic" || data12 === "select_clinic" || data12 === "book_appointment" || data12 === "request_arrival" || data12 === "confirm_arrival" || data12 === "start_consultation" || data12 === "complete_consultation" || data12 === "cancel_appointment" || data12 === "request_video" || data12 === "admit_video" || data12 === "join_video" || data12 === "leave_video" || data12 === "mute_microphone" || data12 === "unmute_microphone" || data12 === "pause_camera" || data12 === "resume_camera" || data12 === "switch_language" || data12 === "download_android" || data12 === "install_pwa" || data12 === "tutorial" || data12 === "browse_clinics" || data12 === "filter_clinics" || data12 === "view_clinic" || data12 === "load_more_clinics" || data12 === "publish_clinic" || data12 === "withdraw_clinic" || data12 === "save_private_profile" || data12 === "revoke_invite" || data12 === "remove_staff" || data12 === "review_invite" || data12 === "sign_out" || data12 === "check_verification" || data12 === "browse_slots" || data12 === "create_slot" || data12 === "cancel_slot" || data12 === "view_platform" || data12 === "browse_platform_clinics" || data12 === "moderate_clinic" || data12 === "view_platform_audit" || data12 === "view_queue" || data12 === "refresh_queue" || data12 === "view_notifications" || data12 === "refresh_notifications" || data12 === "read_notification" || data12 === "open_notification" || data12 === "view_calendly" || data12 === "connect_calendly" || data12 === "complete_calendly" || data12 === "disconnect_calendly" || data12 === "view_push_settings" || data12 === "enable_push" || data12 === "disable_push" || data12 === "test_push")) {
                                                      validate10.errors = [{ instancePath: instancePath + "/events/" + i0 + "/action", schemaPath: "#/properties/events/items/properties/action/enum", keyword: "enum", params: { allowedValues: schema11.properties.events.items.properties.action.enum }, message: "must be equal to one of the allowed values" }];
                                                      return false;
                                                    }
                                                    var valid2 = _errs27 === errors;
                                                  } else {
                                                    var valid2 = true;
                                                  }
                                                  if (valid2) {
                                                    if (data1.step !== void 0) {
                                                      let data13 = data1.step;
                                                      const _errs29 = errors;
                                                      if (!(typeof data13 == "number" && (!(data13 % 1) && !isNaN(data13)) && isFinite(data13))) {
                                                        validate10.errors = [{ instancePath: instancePath + "/events/" + i0 + "/step", schemaPath: "#/properties/events/items/properties/step/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                        return false;
                                                      }
                                                      if (errors === _errs29) {
                                                        if (typeof data13 == "number" && isFinite(data13)) {
                                                          if (data13 > 12 || isNaN(data13)) {
                                                            validate10.errors = [{ instancePath: instancePath + "/events/" + i0 + "/step", schemaPath: "#/properties/events/items/properties/step/maximum", keyword: "maximum", params: { comparison: "<=", limit: 12 }, message: "must be <= 12" }];
                                                            return false;
                                                          } else {
                                                            if (data13 < 1 || isNaN(data13)) {
                                                              validate10.errors = [{ instancePath: instancePath + "/events/" + i0 + "/step", schemaPath: "#/properties/events/items/properties/step/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                              return false;
                                                            }
                                                          }
                                                        }
                                                      }
                                                      var valid2 = _errs29 === errors;
                                                    } else {
                                                      var valid2 = true;
                                                    }
                                                    if (valid2) {
                                                      if (data1.campaign !== void 0) {
                                                        let data14 = data1.campaign;
                                                        const _errs31 = errors;
                                                        if (typeof data14 !== "string") {
                                                          validate10.errors = [{ instancePath: instancePath + "/events/" + i0 + "/campaign", schemaPath: "#/properties/events/items/properties/campaign/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                          return false;
                                                        }
                                                        if (!(data14 === "mvp_launch" || data14 === "scheduled_video" || data14 === "notifications" || data14 === "calendly" || data14 === "on_demand")) {
                                                          validate10.errors = [{ instancePath: instancePath + "/events/" + i0 + "/campaign", schemaPath: "#/properties/events/items/properties/campaign/enum", keyword: "enum", params: { allowedValues: schema11.properties.events.items.properties.campaign.enum }, message: "must be equal to one of the allowed values" }];
                                                          return false;
                                                        }
                                                        var valid2 = _errs31 === errors;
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
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        } else {
                          validate10.errors = [{ instancePath: instancePath + "/events/" + i0, schemaPath: "#/properties/events/items/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                          return false;
                        }
                      }
                      var valid1 = _errs4 === errors;
                      if (!valid1) {
                        break;
                      }
                    }
                  }
                }
              } else {
                validate10.errors = [{ instancePath: instancePath + "/events", schemaPath: "#/properties/events/type", keyword: "type", params: { type: "array" }, message: "must be array" }];
                return false;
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
  usage_batch_default as default,
  validate
};
