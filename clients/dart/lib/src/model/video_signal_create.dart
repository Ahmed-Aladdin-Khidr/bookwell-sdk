//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'video_signal_create.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class VideoSignalCreate {
  /// Returns a new [VideoSignalCreate] instance.
  VideoSignalCreate({

    required  this.clientId,

    required  this.epoch,

    required  this.kind,

    required  this.payload,
  });

  @JsonKey(

    name: r'clientId',
    required: true,
    includeIfNull: false,
  )


  final String clientId;



  @JsonKey(

    name: r'epoch',
    required: true,
    includeIfNull: false,
  )


  final String epoch;



  @JsonKey(

    name: r'kind',
    required: true,
    includeIfNull: false,
  )


  final VideoSignalCreateKindEnum kind;



      /// Ephemeral SDP or JSON ICE candidate. Validate semantics and UTF-8 byte limit server-side; exclude from logs, analytics, URLs and offline caches.
  @JsonKey(

    name: r'payload',
    required: true,
    includeIfNull: false,
  )


  final String payload;





    @override
    bool operator ==(Object other) => identical(this, other) || other is VideoSignalCreate &&
      other.clientId == clientId &&
      other.epoch == epoch &&
      other.kind == kind &&
      other.payload == payload;

    @override
    int get hashCode =>
        clientId.hashCode +
        epoch.hashCode +
        kind.hashCode +
        payload.hashCode;

  factory VideoSignalCreate.fromJson(Map<String, dynamic> json) => _$VideoSignalCreateFromJson(json);

  Map<String, dynamic> toJson() => _$VideoSignalCreateToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

enum VideoSignalCreateKindEnum {
@JsonValue(r'offer')
offer(r'offer'),
@JsonValue(r'answer')
answer(r'answer'),
@JsonValue(r'ice')
ice(r'ice');

const VideoSignalCreateKindEnum(this.value);

final String value;

@override
String toString() => value;
}
