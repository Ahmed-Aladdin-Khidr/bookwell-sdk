//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'video_ice_server.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class VideoIceServer {
  /// Returns a new [VideoIceServer] instance.
  VideoIceServer({

    required  this.urls,

    required  this.username,

    required  this.credential,
  });

  @JsonKey(

    name: r'urls',
    required: true,
    includeIfNull: false,
  )


  final List<String> urls;



  @JsonKey(

    name: r'username',
    required: true,
    includeIfNull: true,
  )


  final String? username;



      /// Short-lived relay credential only, never a provider secret.
  @JsonKey(

    name: r'credential',
    required: true,
    includeIfNull: true,
  )


  final String? credential;





    @override
    bool operator ==(Object other) => identical(this, other) || other is VideoIceServer &&
      other.urls == urls &&
      other.username == username &&
      other.credential == credential;

    @override
    int get hashCode =>
        urls.hashCode +
        (username == null ? 0 : username.hashCode) +
        (credential == null ? 0 : credential.hashCode);

  factory VideoIceServer.fromJson(Map<String, dynamic> json) => _$VideoIceServerFromJson(json);

  Map<String, dynamic> toJson() => _$VideoIceServerToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}
