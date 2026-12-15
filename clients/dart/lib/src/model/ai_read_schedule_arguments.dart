//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'ai_read_schedule_arguments.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class AiReadScheduleArguments {
  /// Returns a new [AiReadScheduleArguments] instance.
  AiReadScheduleArguments({

    required  this.clinicRef,

    required  this.day,
  });

  @JsonKey(

    name: r'clinicRef',
    required: true,
    includeIfNull: false,
  )


  final String clinicRef;



  @JsonKey(

    name: r'day',
    required: true,
    includeIfNull: false,
  )


  final String day;





    @override
    bool operator ==(Object other) => identical(this, other) || other is AiReadScheduleArguments &&
      other.clinicRef == clinicRef &&
      other.day == day;

    @override
    int get hashCode =>
        clinicRef.hashCode +
        day.hashCode;

  factory AiReadScheduleArguments.fromJson(Map<String, dynamic> json) => _$AiReadScheduleArgumentsFromJson(json);

  Map<String, dynamic> toJson() => _$AiReadScheduleArgumentsToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}
