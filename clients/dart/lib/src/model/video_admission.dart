//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'video_admission.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class VideoAdmission {
  /// Returns a new [VideoAdmission] instance.
  VideoAdmission({

    required  this.confirmAdmission,

    required  this.requestId,

    required  this.epoch,
  });

  @JsonKey(

    name: r'confirmAdmission',
    required: true,
    includeIfNull: false,
  )


  final bool confirmAdmission;



  @JsonKey(

    name: r'requestId',
    required: true,
    includeIfNull: false,
  )


  final String requestId;



  @JsonKey(

    name: r'epoch',
    required: true,
    includeIfNull: false,
  )


  final String epoch;





    @override
    bool operator ==(Object other) => identical(this, other) || other is VideoAdmission &&
      other.confirmAdmission == confirmAdmission &&
      other.requestId == requestId &&
      other.epoch == epoch;

    @override
    int get hashCode =>
        confirmAdmission.hashCode +
        requestId.hashCode +
        epoch.hashCode;

  factory VideoAdmission.fromJson(Map<String, dynamic> json) => _$VideoAdmissionFromJson(json);

  Map<String, dynamic> toJson() => _$VideoAdmissionToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}
