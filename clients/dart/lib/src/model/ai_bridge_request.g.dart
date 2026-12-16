// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'ai_bridge_request.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$AiBridgeRequestCWProxy {
  AiBridgeRequest version(AiBridgeRequestVersionEnum version);

  AiBridgeRequest requestId(String requestId);

  AiBridgeRequest contextDigest(String contextDigest);

  AiBridgeRequest disclosureId(String disclosureId);

  AiBridgeRequest language(AiBridgeRequestLanguageEnum language);

  AiBridgeRequest message(String message);

  AiBridgeRequest allowedTools(
    Set<AiBridgeRequestAllowedToolsEnum> allowedTools,
  );

  AiBridgeRequest choices(List<AiBridgeRequestChoicesInner> choices);

  AiBridgeRequest disclosureDigest(String disclosureDigest);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `AiBridgeRequest(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// AiBridgeRequest(...).copyWith(id: 12, name: "My name")
  /// ```
  AiBridgeRequest call({
    AiBridgeRequestVersionEnum version,
    String requestId,
    String contextDigest,
    String disclosureId,
    AiBridgeRequestLanguageEnum language,
    String message,
    Set<AiBridgeRequestAllowedToolsEnum> allowedTools,
    List<AiBridgeRequestChoicesInner> choices,
    String disclosureDigest,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfAiBridgeRequest.copyWith(...)` or call `instanceOfAiBridgeRequest.copyWith.fieldName(value)` for a single field.
class _$AiBridgeRequestCWProxyImpl implements _$AiBridgeRequestCWProxy {
  const _$AiBridgeRequestCWProxyImpl(this._value);

  final AiBridgeRequest _value;

  @override
  AiBridgeRequest version(AiBridgeRequestVersionEnum version) =>
      call(version: version);

  @override
  AiBridgeRequest requestId(String requestId) => call(requestId: requestId);

  @override
  AiBridgeRequest contextDigest(String contextDigest) =>
      call(contextDigest: contextDigest);

  @override
  AiBridgeRequest disclosureId(String disclosureId) =>
      call(disclosureId: disclosureId);

  @override
  AiBridgeRequest language(AiBridgeRequestLanguageEnum language) =>
      call(language: language);

  @override
  AiBridgeRequest message(String message) => call(message: message);

  @override
  AiBridgeRequest allowedTools(
    Set<AiBridgeRequestAllowedToolsEnum> allowedTools,
  ) => call(allowedTools: allowedTools);

  @override
  AiBridgeRequest choices(List<AiBridgeRequestChoicesInner> choices) =>
      call(choices: choices);

  @override
  AiBridgeRequest disclosureDigest(String disclosureDigest) =>
      call(disclosureDigest: disclosureDigest);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `AiBridgeRequest(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// AiBridgeRequest(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  AiBridgeRequest call({
    Object? version = const $CopyWithPlaceholder(),
    Object? requestId = const $CopyWithPlaceholder(),
    Object? contextDigest = const $CopyWithPlaceholder(),
    Object? disclosureId = const $CopyWithPlaceholder(),
    Object? language = const $CopyWithPlaceholder(),
    Object? message = const $CopyWithPlaceholder(),
    Object? allowedTools = const $CopyWithPlaceholder(),
    Object? choices = const $CopyWithPlaceholder(),
    Object? disclosureDigest = const $CopyWithPlaceholder(),
  }) {
    return AiBridgeRequest(
      version: version == const $CopyWithPlaceholder() || version == null
          ? _value.version
          // ignore: cast_nullable_to_non_nullable
          : version as AiBridgeRequestVersionEnum,
      requestId: requestId == const $CopyWithPlaceholder() || requestId == null
          ? _value.requestId
          // ignore: cast_nullable_to_non_nullable
          : requestId as String,
      contextDigest:
          contextDigest == const $CopyWithPlaceholder() || contextDigest == null
          ? _value.contextDigest
          // ignore: cast_nullable_to_non_nullable
          : contextDigest as String,
      disclosureId:
          disclosureId == const $CopyWithPlaceholder() || disclosureId == null
          ? _value.disclosureId
          // ignore: cast_nullable_to_non_nullable
          : disclosureId as String,
      language: language == const $CopyWithPlaceholder() || language == null
          ? _value.language
          // ignore: cast_nullable_to_non_nullable
          : language as AiBridgeRequestLanguageEnum,
      message: message == const $CopyWithPlaceholder() || message == null
          ? _value.message
          // ignore: cast_nullable_to_non_nullable
          : message as String,
      allowedTools:
          allowedTools == const $CopyWithPlaceholder() || allowedTools == null
          ? _value.allowedTools
          // ignore: cast_nullable_to_non_nullable
          : allowedTools as Set<AiBridgeRequestAllowedToolsEnum>,
      choices: choices == const $CopyWithPlaceholder() || choices == null
          ? _value.choices
          // ignore: cast_nullable_to_non_nullable
          : choices as List<AiBridgeRequestChoicesInner>,
      disclosureDigest:
          disclosureDigest == const $CopyWithPlaceholder() ||
              disclosureDigest == null
          ? _value.disclosureDigest
          // ignore: cast_nullable_to_non_nullable
          : disclosureDigest as String,
    );
  }
}

extension $AiBridgeRequestCopyWith on AiBridgeRequest {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfAiBridgeRequest.copyWith(...)` or `instanceOfAiBridgeRequest.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$AiBridgeRequestCWProxy get copyWith => _$AiBridgeRequestCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

AiBridgeRequest _$AiBridgeRequestFromJson(
  Map<String, dynamic> json,
) => $checkedCreate('AiBridgeRequest', json, ($checkedConvert) {
  $checkKeys(
    json,
    requiredKeys: const [
      'version',
      'requestId',
      'contextDigest',
      'disclosureId',
      'language',
      'message',
      'allowedTools',
      'choices',
      'disclosureDigest',
    ],
  );
  final val = AiBridgeRequest(
    version: $checkedConvert(
      'version',
      (v) => $enumDecode(_$AiBridgeRequestVersionEnumEnumMap, v),
    ),
    requestId: $checkedConvert('requestId', (v) => v as String),
    contextDigest: $checkedConvert('contextDigest', (v) => v as String),
    disclosureId: $checkedConvert('disclosureId', (v) => v as String),
    language: $checkedConvert(
      'language',
      (v) => $enumDecode(_$AiBridgeRequestLanguageEnumEnumMap, v),
    ),
    message: $checkedConvert('message', (v) => v as String),
    allowedTools: $checkedConvert(
      'allowedTools',
      (v) => (v as List<dynamic>)
          .map((e) => $enumDecode(_$AiBridgeRequestAllowedToolsEnumEnumMap, e))
          .toSet(),
    ),
    choices: $checkedConvert(
      'choices',
      (v) => (v as List<dynamic>)
          .map(
            (e) =>
                AiBridgeRequestChoicesInner.fromJson(e as Map<String, dynamic>),
          )
          .toList(),
    ),
    disclosureDigest: $checkedConvert('disclosureDigest', (v) => v as String),
  );
  return val;
});

Map<String, dynamic> _$AiBridgeRequestToJson(AiBridgeRequest instance) =>
    <String, dynamic>{
      'version': _$AiBridgeRequestVersionEnumEnumMap[instance.version]!,
      'requestId': instance.requestId,
      'contextDigest': instance.contextDigest,
      'disclosureId': instance.disclosureId,
      'language': _$AiBridgeRequestLanguageEnumEnumMap[instance.language]!,
      'message': instance.message,
      'allowedTools': instance.allowedTools
          .map((e) => _$AiBridgeRequestAllowedToolsEnumEnumMap[e]!)
          .toList(),
      'choices': instance.choices.map((e) => e.toJson()).toList(),
      'disclosureDigest': instance.disclosureDigest,
    };

const _$AiBridgeRequestVersionEnumEnumMap = {
  AiBridgeRequestVersionEnum.number1: 1,
};

const _$AiBridgeRequestLanguageEnumEnumMap = {
  AiBridgeRequestLanguageEnum.en: 'en',
  AiBridgeRequestLanguageEnum.ar: 'ar',
};

const _$AiBridgeRequestAllowedToolsEnumEnumMap = {
  AiBridgeRequestAllowedToolsEnum.clarify: 'clarify',
  AiBridgeRequestAllowedToolsEnum.findClinics: 'find_clinics',
  AiBridgeRequestAllowedToolsEnum.findSlots: 'find_slots',
  AiBridgeRequestAllowedToolsEnum.prepareBooking: 'prepare_booking',
  AiBridgeRequestAllowedToolsEnum.readSchedule: 'read_schedule',
  AiBridgeRequestAllowedToolsEnum.answerProductQuestion:
      'answer_product_question',
};
