//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'clinic_create.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class ClinicCreate {
  /// Returns a new [ClinicCreate] instance.
  ClinicCreate({

    required  this.name,

    required  this.timezone,

    required  this.requestId,
  });

  @JsonKey(

    name: r'name',
    required: true,
    includeIfNull: false,
  )


  final String name;



  @JsonKey(

    name: r'timezone',
    required: true,
    includeIfNull: false,
  )


  final String timezone;



  @JsonKey(

    name: r'requestId',
    required: true,
    includeIfNull: false,
  )


  final String requestId;





    @override
    bool operator ==(Object other) => identical(this, other) || other is ClinicCreate &&
      other.name == name &&
      other.timezone == timezone &&
      other.requestId == requestId;

    @override
    int get hashCode =>
        name.hashCode +
        timezone.hashCode +
        requestId.hashCode;

  factory ClinicCreate.fromJson(Map<String, dynamic> json) => _$ClinicCreateFromJson(json);

  Map<String, dynamic> toJson() => _$ClinicCreateToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}
