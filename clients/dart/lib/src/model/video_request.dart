//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'video_request.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class VideoRequest {
  /// Returns a new [VideoRequest] instance.
  VideoRequest({

    required  this.confirmRequest,

    required  this.requestId,
  });

  @JsonKey(

    name: r'confirmRequest',
    required: true,
    includeIfNull: false,
  )


  final bool confirmRequest;



  @JsonKey(

    name: r'requestId',
    required: true,
    includeIfNull: false,
  )


  final String requestId;





    @override
    bool operator ==(Object other) => identical(this, other) || other is VideoRequest &&
      other.confirmRequest == confirmRequest &&
      other.requestId == requestId;

    @override
    int get hashCode =>
        confirmRequest.hashCode +
        requestId.hashCode;

  factory VideoRequest.fromJson(Map<String, dynamic> json) => _$VideoRequestFromJson(json);

  Map<String, dynamic> toJson() => _$VideoRequestToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}
