// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'video_session.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$VideoSessionCWProxy {
  VideoSession sessionId(String sessionId);

  VideoSession epoch(String epoch);

  VideoSession state(VideoSessionStateEnum state);

  VideoSession participant(VideoSessionParticipantEnum participant);

  VideoSession expiresAt(int expiresAt);

  VideoSession canAdmit(bool canAdmit);

  VideoSession canSignal(bool canSignal);

  VideoSession connectivity(VideoSessionConnectivityEnum connectivity);

  VideoSession iceServers(List<VideoIceServer> iceServers);

  VideoSession generatedAt(int generatedAt);

  VideoSession refreshAfterSeconds(
    VideoSessionRefreshAfterSecondsEnum refreshAfterSeconds,
  );

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `VideoSession(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// VideoSession(...).copyWith(id: 12, name: "My name")
  /// ```
  VideoSession call({
    String sessionId,
    String epoch,
    VideoSessionStateEnum state,
    VideoSessionParticipantEnum participant,
    int expiresAt,
    bool canAdmit,
    bool canSignal,
    VideoSessionConnectivityEnum connectivity,
    List<VideoIceServer> iceServers,
    int generatedAt,
    VideoSessionRefreshAfterSecondsEnum refreshAfterSeconds,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfVideoSession.copyWith(...)` or call `instanceOfVideoSession.copyWith.fieldName(value)` for a single field.
class _$VideoSessionCWProxyImpl implements _$VideoSessionCWProxy {
  const _$VideoSessionCWProxyImpl(this._value);

  final VideoSession _value;

  @override
  VideoSession sessionId(String sessionId) => call(sessionId: sessionId);

  @override
  VideoSession epoch(String epoch) => call(epoch: epoch);

  @override
  VideoSession state(VideoSessionStateEnum state) => call(state: state);

  @override
  VideoSession participant(VideoSessionParticipantEnum participant) =>
      call(participant: participant);

  @override
  VideoSession expiresAt(int expiresAt) => call(expiresAt: expiresAt);

  @override
  VideoSession canAdmit(bool canAdmit) => call(canAdmit: canAdmit);

  @override
  VideoSession canSignal(bool canSignal) => call(canSignal: canSignal);

  @override
  VideoSession connectivity(VideoSessionConnectivityEnum connectivity) =>
      call(connectivity: connectivity);

  @override
  VideoSession iceServers(List<VideoIceServer> iceServers) =>
      call(iceServers: iceServers);

  @override
  VideoSession generatedAt(int generatedAt) => call(generatedAt: generatedAt);

  @override
  VideoSession refreshAfterSeconds(
    VideoSessionRefreshAfterSecondsEnum refreshAfterSeconds,
  ) => call(refreshAfterSeconds: refreshAfterSeconds);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `VideoSession(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// VideoSession(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  VideoSession call({
    Object? sessionId = const $CopyWithPlaceholder(),
    Object? epoch = const $CopyWithPlaceholder(),
    Object? state = const $CopyWithPlaceholder(),
    Object? participant = const $CopyWithPlaceholder(),
    Object? expiresAt = const $CopyWithPlaceholder(),
    Object? canAdmit = const $CopyWithPlaceholder(),
    Object? canSignal = const $CopyWithPlaceholder(),
    Object? connectivity = const $CopyWithPlaceholder(),
    Object? iceServers = const $CopyWithPlaceholder(),
    Object? generatedAt = const $CopyWithPlaceholder(),
    Object? refreshAfterSeconds = const $CopyWithPlaceholder(),
  }) {
    return VideoSession(
      sessionId: sessionId == const $CopyWithPlaceholder() || sessionId == null
          ? _value.sessionId
          // ignore: cast_nullable_to_non_nullable
          : sessionId as String,
      epoch: epoch == const $CopyWithPlaceholder() || epoch == null
          ? _value.epoch
          // ignore: cast_nullable_to_non_nullable
          : epoch as String,
      state: state == const $CopyWithPlaceholder() || state == null
          ? _value.state
          // ignore: cast_nullable_to_non_nullable
          : state as VideoSessionStateEnum,
      participant:
          participant == const $CopyWithPlaceholder() || participant == null
          ? _value.participant
          // ignore: cast_nullable_to_non_nullable
          : participant as VideoSessionParticipantEnum,
      expiresAt: expiresAt == const $CopyWithPlaceholder() || expiresAt == null
          ? _value.expiresAt
          // ignore: cast_nullable_to_non_nullable
          : expiresAt as int,
      canAdmit: canAdmit == const $CopyWithPlaceholder() || canAdmit == null
          ? _value.canAdmit
          // ignore: cast_nullable_to_non_nullable
          : canAdmit as bool,
      canSignal: canSignal == const $CopyWithPlaceholder() || canSignal == null
          ? _value.canSignal
          // ignore: cast_nullable_to_non_nullable
          : canSignal as bool,
      connectivity:
          connectivity == const $CopyWithPlaceholder() || connectivity == null
          ? _value.connectivity
          // ignore: cast_nullable_to_non_nullable
          : connectivity as VideoSessionConnectivityEnum,
      iceServers:
          iceServers == const $CopyWithPlaceholder() || iceServers == null
          ? _value.iceServers
          // ignore: cast_nullable_to_non_nullable
          : iceServers as List<VideoIceServer>,
      generatedAt:
          generatedAt == const $CopyWithPlaceholder() || generatedAt == null
          ? _value.generatedAt
          // ignore: cast_nullable_to_non_nullable
          : generatedAt as int,
      refreshAfterSeconds:
          refreshAfterSeconds == const $CopyWithPlaceholder() ||
              refreshAfterSeconds == null
          ? _value.refreshAfterSeconds
          // ignore: cast_nullable_to_non_nullable
          : refreshAfterSeconds as VideoSessionRefreshAfterSecondsEnum,
    );
  }
}

extension $VideoSessionCopyWith on VideoSession {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfVideoSession.copyWith(...)` or `instanceOfVideoSession.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$VideoSessionCWProxy get copyWith => _$VideoSessionCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

VideoSession _$VideoSessionFromJson(Map<String, dynamic> json) =>
    $checkedCreate('VideoSession', json, ($checkedConvert) {
      $checkKeys(
        json,
        requiredKeys: const [
          'sessionId',
          'epoch',
          'state',
          'participant',
          'expiresAt',
          'canAdmit',
          'canSignal',
          'connectivity',
          'iceServers',
          'generatedAt',
          'refreshAfterSeconds',
        ],
      );
      final val = VideoSession(
        sessionId: $checkedConvert('sessionId', (v) => v as String),
        epoch: $checkedConvert('epoch', (v) => v as String),
        state: $checkedConvert(
          'state',
          (v) => $enumDecode(_$VideoSessionStateEnumEnumMap, v),
        ),
        participant: $checkedConvert(
          'participant',
          (v) => $enumDecode(_$VideoSessionParticipantEnumEnumMap, v),
        ),
        expiresAt: $checkedConvert('expiresAt', (v) => (v as num).toInt()),
        canAdmit: $checkedConvert('canAdmit', (v) => v as bool),
        canSignal: $checkedConvert('canSignal', (v) => v as bool),
        connectivity: $checkedConvert(
          'connectivity',
          (v) => $enumDecode(_$VideoSessionConnectivityEnumEnumMap, v),
        ),
        iceServers: $checkedConvert(
          'iceServers',
          (v) => (v as List<dynamic>)
              .map((e) => VideoIceServer.fromJson(e as Map<String, dynamic>))
              .toList(),
        ),
        generatedAt: $checkedConvert('generatedAt', (v) => (v as num).toInt()),
        refreshAfterSeconds: $checkedConvert(
          'refreshAfterSeconds',
          (v) => $enumDecode(_$VideoSessionRefreshAfterSecondsEnumEnumMap, v),
        ),
      );
      return val;
    });

Map<String, dynamic> _$VideoSessionToJson(
  VideoSession instance,
) => <String, dynamic>{
  'sessionId': instance.sessionId,
  'epoch': instance.epoch,
  'state': _$VideoSessionStateEnumEnumMap[instance.state]!,
  'participant': _$VideoSessionParticipantEnumEnumMap[instance.participant]!,
  'expiresAt': instance.expiresAt,
  'canAdmit': instance.canAdmit,
  'canSignal': instance.canSignal,
  'connectivity': _$VideoSessionConnectivityEnumEnumMap[instance.connectivity]!,
  'iceServers': instance.iceServers.map((e) => e.toJson()).toList(),
  'generatedAt': instance.generatedAt,
  'refreshAfterSeconds':
      _$VideoSessionRefreshAfterSecondsEnumEnumMap[instance
          .refreshAfterSeconds]!,
};

const _$VideoSessionStateEnumEnumMap = {
  VideoSessionStateEnum.waiting: 'waiting',
  VideoSessionStateEnum.admitted: 'admitted',
  VideoSessionStateEnum.ended: 'ended',
  VideoSessionStateEnum.expired: 'expired',
};

const _$VideoSessionParticipantEnumEnumMap = {
  VideoSessionParticipantEnum.patient: 'patient',
  VideoSessionParticipantEnum.clinician: 'clinician',
};

const _$VideoSessionConnectivityEnumEnumMap = {
  VideoSessionConnectivityEnum.directOnly: 'direct_only',
  VideoSessionConnectivityEnum.relayAvailable: 'relay_available',
};

const _$VideoSessionRefreshAfterSecondsEnumEnumMap = {
  VideoSessionRefreshAfterSecondsEnum.number3: 3,
};
