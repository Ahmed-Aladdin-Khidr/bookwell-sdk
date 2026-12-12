//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'notification_clinic.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class NotificationClinic {
  /// Returns a new [NotificationClinic] instance.
  NotificationClinic({

    required  this.clinicId,

    required  this.name,

    required  this.nameAr,
  });

          // minimum: 1
          // maximum: 9007199254740991
  @JsonKey(

    name: r'clinicId',
    required: true,
    includeIfNull: false,
  )


  final int clinicId;



  @JsonKey(

    name: r'name',
    required: true,
    includeIfNull: false,
  )


  final String name;



  @JsonKey(

    name: r'nameAr',
    required: true,
    includeIfNull: false,
  )


  final String nameAr;





    @override
    bool operator ==(Object other) => identical(this, other) || other is NotificationClinic &&
      other.clinicId == clinicId &&
      other.name == name &&
      other.nameAr == nameAr;

    @override
    int get hashCode =>
        clinicId.hashCode +
        name.hashCode +
        nameAr.hashCode;

  factory NotificationClinic.fromJson(Map<String, dynamic> json) => _$NotificationClinicFromJson(json);

  Map<String, dynamic> toJson() => _$NotificationClinicToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}
