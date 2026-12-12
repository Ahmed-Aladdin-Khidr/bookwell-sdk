//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'platform_access.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class PlatformAccess {
  /// Returns a new [PlatformAccess] instance.
  PlatformAccess({

    required  this.role,
  });

  @JsonKey(

    name: r'role',
    required: true,
    includeIfNull: false,
  )


  final PlatformAccessRoleEnum role;





    @override
    bool operator ==(Object other) => identical(this, other) || other is PlatformAccess &&
      other.role == role;

    @override
    int get hashCode =>
        role.hashCode;

  factory PlatformAccess.fromJson(Map<String, dynamic> json) => _$PlatformAccessFromJson(json);

  Map<String, dynamic> toJson() => _$PlatformAccessToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

enum PlatformAccessRoleEnum {
@JsonValue(r'platform_admin')
platformAdmin(r'platform_admin');

const PlatformAccessRoleEnum(this.value);

final String value;

@override
String toString() => value;
}
