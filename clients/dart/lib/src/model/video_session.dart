//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:bookwell_sdk/src/model/video_ice_server.dart';
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'video_session.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class VideoSession {
  /// Returns a new [VideoSession] instance.
  VideoSession({

    required  this.sessionId,

    required  this.epoch,

    required  this.state,

    required  this.participant,

    required  this.expiresAt,

    required  this.canAdmit,

    required  this.canSignal,

    required  this.connectivity,

    required  this.iceServers,

    required  this.generatedAt,

    required  this.refreshAfterSeconds,
  });

  @JsonKey(

    name: r'sessionId',
    required: true,
    includeIfNull: false,
  )


  final String sessionId;



  @JsonKey(

    name: r'epoch',
    required: true,
    includeIfNull: false,
  )


  final String epoch;



  @JsonKey(

    name: r'state',
    required: true,
    includeIfNull: false,
  )


  final VideoSessionStateEnum state;



  @JsonKey(

    name: r'participant',
    required: true,
    includeIfNull: false,
  )


  final VideoSessionParticipantEnum participant;



          // minimum: 1
          // maximum: 9007199254740991
  @JsonKey(

    name: r'expiresAt',
    required: true,
    includeIfNull: false,
  )


  final int expiresAt;



  @JsonKey(

    name: r'canAdmit',
    required: true,
    includeIfNull: false,
  )


  final bool canAdmit;



  @JsonKey(

    name: r'canSignal',
    required: true,
    includeIfNull: false,
  )


  final bool canSignal;



      /// Direct-only calls may fail on restrictive networks. No automatic paid fallback.
  @JsonKey(

    name: r'connectivity',
    required: true,
    includeIfNull: false,
  )


  final VideoSessionConnectivityEnum connectivity;



  @JsonKey(

    name: r'iceServers',
    required: true,
    includeIfNull: false,
  )


  final List<VideoIceServer> iceServers;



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


  final VideoSessionRefreshAfterSecondsEnum refreshAfterSeconds;





    @override
    bool operator ==(Object other) => identical(this, other) || other is VideoSession &&
      other.sessionId == sessionId &&
      other.epoch == epoch &&
      other.state == state &&
      other.participant == participant &&
      other.expiresAt == expiresAt &&
      other.canAdmit == canAdmit &&
      other.canSignal == canSignal &&
      other.connectivity == connectivity &&
      other.iceServers == iceServers &&
      other.generatedAt == generatedAt &&
      other.refreshAfterSeconds == refreshAfterSeconds;

    @override
    int get hashCode =>
        sessionId.hashCode +
        epoch.hashCode +
        state.hashCode +
        participant.hashCode +
        expiresAt.hashCode +
        canAdmit.hashCode +
        canSignal.hashCode +
        connectivity.hashCode +
        iceServers.hashCode +
        generatedAt.hashCode +
        refreshAfterSeconds.hashCode;

  factory VideoSession.fromJson(Map<String, dynamic> json) => _$VideoSessionFromJson(json);

  Map<String, dynamic> toJson() => _$VideoSessionToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

enum VideoSessionStateEnum {
@JsonValue(r'waiting')
waiting(r'waiting'),
@JsonValue(r'admitted')
admitted(r'admitted'),
@JsonValue(r'ended')
ended(r'ended'),
@JsonValue(r'expired')
expired(r'expired');

const VideoSessionStateEnum(this.value);

final String value;

@override
String toString() => value;
}


enum VideoSessionParticipantEnum {
@JsonValue(r'patient')
patient(r'patient'),
@JsonValue(r'clinician')
clinician(r'clinician');

const VideoSessionParticipantEnum(this.value);

final String value;

@override
String toString() => value;
}


/// Direct-only calls may fail on restrictive networks. No automatic paid fallback.
enum VideoSessionConnectivityEnum {
@JsonValue(r'direct_only')
directOnly(r'direct_only'),
@JsonValue(r'relay_available')
relayAvailable(r'relay_available');

const VideoSessionConnectivityEnum(this.value);

final String value;

@override
String toString() => value;
}


enum VideoSessionRefreshAfterSecondsEnum {
@JsonValue(3)
number3('3');

const VideoSessionRefreshAfterSecondsEnum(this.value);

final String value;

@override
String toString() => value;
}
