//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:bookwell_sdk/src/model/ai_tool_arguments.dart';
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'ai_plan.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class AiPlan {
  /// Returns a new [AiPlan] instance.
  AiPlan({

    required  this.version,

    required  this.requestId,

    required  this.contextDigest,

    required  this.tool,

    required  this.arguments,
  });

  @JsonKey(

    name: r'version',
    required: true,
    includeIfNull: false,
  )


  final AiPlanVersionEnum version;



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

    name: r'tool',
    required: true,
    includeIfNull: false,
  )


  final AiPlanToolEnum tool;



  @JsonKey(

    name: r'arguments',
    required: true,
    includeIfNull: false,
  )


  final AiToolArguments arguments;





    @override
    bool operator ==(Object other) => identical(this, other) || other is AiPlan &&
      other.version == version &&
      other.requestId == requestId &&
      other.contextDigest == contextDigest &&
      other.tool == tool &&
      other.arguments == arguments;

    @override
    int get hashCode =>
        version.hashCode +
        requestId.hashCode +
        contextDigest.hashCode +
        tool.hashCode +
        arguments.hashCode;

  factory AiPlan.fromJson(Map<String, dynamic> json) => _$AiPlanFromJson(json);

  Map<String, dynamic> toJson() => _$AiPlanToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

enum AiPlanVersionEnum {
@JsonValue(1)
number1('1');

const AiPlanVersionEnum(this.value);

final String value;

@override
String toString() => value;
}


enum AiPlanToolEnum {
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

const AiPlanToolEnum(this.value);

final String value;

@override
String toString() => value;
}
