//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'clinic_queue_move_next.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class ClinicQueueMoveNext {
  /// Returns a new [ClinicQueueMoveNext] instance.
  ClinicQueueMoveNext({

    required  this.source_,

    required  this.appointmentId,

    required  this.expectedRevision,

    required  this.requestId,
  });

  @JsonKey(

    name: r'source',
    required: true,
    includeIfNull: false,
  )


  final ClinicQueueMoveNextSource_Enum source_;



  @JsonKey(

    name: r'appointmentId',
    required: true,
    includeIfNull: false,
  )


  final String appointmentId;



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
    bool operator ==(Object other) => identical(this, other) || other is ClinicQueueMoveNext &&
      other.source_ == source_ &&
      other.appointmentId == appointmentId &&
      other.expectedRevision == expectedRevision &&
      other.requestId == requestId;

    @override
    int get hashCode =>
        source_.hashCode +
        appointmentId.hashCode +
        expectedRevision.hashCode +
        requestId.hashCode;

  factory ClinicQueueMoveNext.fromJson(Map<String, dynamic> json) => _$ClinicQueueMoveNextFromJson(json);

  Map<String, dynamic> toJson() => _$ClinicQueueMoveNextToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

enum ClinicQueueMoveNextSource_Enum {
@JsonValue(r'patient')
patient(r'patient'),
@JsonValue(r'office')
office(r'office');

const ClinicQueueMoveNextSource_Enum(this.value);

final String value;

@override
String toString() => value;
}
