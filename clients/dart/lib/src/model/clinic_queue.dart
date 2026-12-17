//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'clinic_queue.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class ClinicQueue {
  /// Returns a new [ClinicQueue] instance.
  ClinicQueue({

    required  this.clinicDay,

    required  this.waiting,

    required  this.inConsultation,

    required  this.generatedAt,

    required  this.refreshAfterSeconds,

     this.policy,
  });

  @JsonKey(

    name: r'clinicDay',
    required: true,
    includeIfNull: false,
  )


  final String clinicDay;



      /// Confirmed-present clinic patients, including office/walk-in records; excludes absent reservations and private identities.
          // minimum: 0
          // maximum: 9007199254740991
  @JsonKey(

    name: r'waiting',
    required: true,
    includeIfNull: false,
  )


  final int waiting;



          // minimum: 0
          // maximum: 9007199254740991
  @JsonKey(

    name: r'inConsultation',
    required: true,
    includeIfNull: false,
  )


  final int inConsultation;



          // minimum: 1
          // maximum: 9007199254740991
  @JsonKey(

    name: r'generatedAt',
    required: true,
    includeIfNull: false,
  )


  final int generatedAt;



  @JsonKey(

    name: r'refreshAfterSeconds',
    required: true,
    includeIfNull: false,
  )


  final ClinicQueueRefreshAfterSecondsEnum refreshAfterSeconds;



  @JsonKey(

    name: r'policy',
    required: false,
    includeIfNull: false,
  )


  final ClinicQueuePolicyEnum? policy;





    @override
    bool operator ==(Object other) => identical(this, other) || other is ClinicQueue &&
      other.clinicDay == clinicDay &&
      other.waiting == waiting &&
      other.inConsultation == inConsultation &&
      other.generatedAt == generatedAt &&
      other.refreshAfterSeconds == refreshAfterSeconds &&
      other.policy == policy;

    @override
    int get hashCode =>
        clinicDay.hashCode +
        waiting.hashCode +
        inConsultation.hashCode +
        generatedAt.hashCode +
        refreshAfterSeconds.hashCode +
        policy.hashCode;

  factory ClinicQueue.fromJson(Map<String, dynamic> json) => _$ClinicQueueFromJson(json);

  Map<String, dynamic> toJson() => _$ClinicQueueToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

enum ClinicQueueRefreshAfterSecondsEnum {
@JsonValue(15)
number15('15');

const ClinicQueueRefreshAfterSecondsEnum(this.value);

final String value;

@override
String toString() => value;
}


enum ClinicQueuePolicyEnum {
@JsonValue(r'arrival')
arrival(r'arrival'),
@JsonValue(r'managed')
managed(r'managed');

const ClinicQueuePolicyEnum(this.value);

final String value;

@override
String toString() => value;
}
