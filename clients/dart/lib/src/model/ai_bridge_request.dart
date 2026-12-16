//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:bookwell_sdk/src/model/ai_bridge_request_choices_inner.dart';
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'ai_bridge_request.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class AiBridgeRequest {
  /// Returns a new [AiBridgeRequest] instance.
  AiBridgeRequest({

    required  this.version,

    required  this.requestId,

    required  this.contextDigest,

    required  this.disclosureId,

    required  this.language,

    required  this.message,

    required  this.allowedTools,

    required  this.choices,

    required  this.disclosureDigest,
  });

  @JsonKey(

    name: r'version',
    required: true,
    includeIfNull: false,
  )


  final AiBridgeRequestVersionEnum version;



  @JsonKey(

    name: r'requestId',
    required: true,
    includeIfNull: false,
  )


  final String requestId;



  @JsonKey(

    name: r'contextDigest',
    required: true,
    includeIfNull: false,
  )


  final String contextDigest;



  @JsonKey(

    name: r'disclosureId',
    required: true,
    includeIfNull: false,
  )


  final String disclosureId;



  @JsonKey(

    name: r'language',
    required: true,
    includeIfNull: false,
  )


  final AiBridgeRequestLanguageEnum language;



  @JsonKey(

    name: r'message',
    required: true,
    includeIfNull: false,
  )


  final String message;



  @JsonKey(

    name: r'allowedTools',
    required: true,
    includeIfNull: false,
  )


  final Set<AiBridgeRequestAllowedToolsEnum> allowedTools;



  @JsonKey(

    name: r'choices',
    required: true,
    includeIfNull: false,
  )


  final List<AiBridgeRequestChoicesInner> choices;



  @JsonKey(

    name: r'disclosureDigest',
    required: true,
    includeIfNull: false,
  )


  final String disclosureDigest;





    @override
    bool operator ==(Object other) => identical(this, other) || other is AiBridgeRequest &&
      other.version == version &&
      other.requestId == requestId &&
      other.contextDigest == contextDigest &&
      other.disclosureId == disclosureId &&
      other.language == language &&
      other.message == message &&
      other.allowedTools == allowedTools &&
      other.choices == choices &&
      other.disclosureDigest == disclosureDigest;

    @override
    int get hashCode =>
        version.hashCode +
        requestId.hashCode +
        contextDigest.hashCode +
        disclosureId.hashCode +
        language.hashCode +
        message.hashCode +
        allowedTools.hashCode +
        choices.hashCode +
        disclosureDigest.hashCode;

  factory AiBridgeRequest.fromJson(Map<String, dynamic> json) => _$AiBridgeRequestFromJson(json);

  Map<String, dynamic> toJson() => _$AiBridgeRequestToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

enum AiBridgeRequestVersionEnum {
@JsonValue(1)
number1('1');

const AiBridgeRequestVersionEnum(this.value);

final String value;

@override
String toString() => value;
}


enum AiBridgeRequestLanguageEnum {
@JsonValue(r'en')
en(r'en'),
@JsonValue(r'ar')
ar(r'ar');

const AiBridgeRequestLanguageEnum(this.value);

final String value;

@override
String toString() => value;
}


enum AiBridgeRequestAllowedToolsEnum {
@JsonValue(r'clarify')
clarify(r'clarify'),
@JsonValue(r'find_clinics')
findClinics(r'find_clinics'),
@JsonValue(r'find_slots')
findSlots(r'find_slots'),
@JsonValue(r'prepare_booking')
prepareBooking(r'prepare_booking'),
@JsonValue(r'read_schedule')
readSchedule(r'read_schedule'),
@JsonValue(r'answer_product_question')
answerProductQuestion(r'answer_product_question');

const AiBridgeRequestAllowedToolsEnum(this.value);

final String value;

@override
String toString() => value;
}
