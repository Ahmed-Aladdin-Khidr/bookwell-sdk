//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'clinic_queue_update.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class ClinicQueueUpdate {
  /// Returns a new [ClinicQueueUpdate] instance.
  ClinicQueueUpdate({

    required  this.policy,

    required  this.expectedRevision,

    required  this.requestId,
  });

  @JsonKey(

    name: r'policy',
    required: true,
    includeIfNull: false,
  )


  final ClinicQueueUpdatePolicyEnum policy;



          // minimum: 0
          // maximum: 9007199254740990
  @JsonKey(

    name: r'expectedRevision',
    required: true,
    includeIfNull: false,
  )


  final int expectedRevision;



  @JsonKey(

    name: r'requestId',
    required: true,
    includeIfNull: false,
  )


  final String requestId;





    @override
    bool operator ==(Object other) => identical(this, other) || other is ClinicQueueUpdate &&
      other.policy == policy &&
      other.expectedRevision == expectedRevision &&
      other.requestId == requestId;

    @override
    int get hashCode =>
        policy.hashCode +
        expectedRevision.hashCode +
        requestId.hashCode;

  factory ClinicQueueUpdate.fromJson(Map<String, dynamic> json) => _$ClinicQueueUpdateFromJson(json);

  Map<String, dynamic> toJson() => _$ClinicQueueUpdateToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

enum ClinicQueueUpdatePolicyEnum {
@JsonValue(r'arrival')
arrival(r'arrival'),
@JsonValue(r'managed')
managed(r'managed');

const ClinicQueueUpdatePolicyEnum(this.value);

final String value;

@override
String toString() => value;
}
