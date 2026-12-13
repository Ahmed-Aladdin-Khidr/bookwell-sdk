//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'push_disable.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class PushDisable {
  /// Returns a new [PushDisable] instance.
  PushDisable({

    required  this.requestId,

    required  this.expectedVersion,

    required  this.confirmDisable,
  });

  @JsonKey(

    name: r'requestId',
    required: true,
    includeIfNull: false,
  )


  final String requestId;



          // minimum: 0
          // maximum: 9007199254740991
  @JsonKey(

    name: r'expectedVersion',
    required: true,
    includeIfNull: false,
  )


  final int expectedVersion;



  @JsonKey(

    name: r'confirmDisable',
    required: true,
    includeIfNull: false,
  )


  final bool confirmDisable;





    @override
    bool operator ==(Object other) => identical(this, other) || other is PushDisable &&
      other.requestId == requestId &&
      other.expectedVersion == expectedVersion &&
      other.confirmDisable == confirmDisable;

    @override
    int get hashCode =>
        requestId.hashCode +
        expectedVersion.hashCode +
        confirmDisable.hashCode;

  factory PushDisable.fromJson(Map<String, dynamic> json) => _$PushDisableFromJson(json);

  Map<String, dynamic> toJson() => _$PushDisableToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}
