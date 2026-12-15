// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'ai_provider_disclosure.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$AiProviderDisclosureCWProxy {
  AiProviderDisclosure id(String id);

  AiProviderDisclosure providerName(String providerName);

  AiProviderDisclosure modelName(String modelName);

  AiProviderDisclosure mode(AiProviderDisclosureModeEnum mode);

  AiProviderDisclosure dataSummary(String dataSummary);

  AiProviderDisclosure retentionSummary(String retentionSummary);

  AiProviderDisclosure trainingSummary(String trainingSummary);

  AiProviderDisclosure processingSummary(String processingSummary);

  AiProviderDisclosure policyUrls(Set<String> policyUrls);

  AiProviderDisclosure checkedAt(String checkedAt);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `AiProviderDisclosure(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// AiProviderDisclosure(...).copyWith(id: 12, name: "My name")
  /// ```
  AiProviderDisclosure call({
    String id,
    String providerName,
    String modelName,
    AiProviderDisclosureModeEnum mode,
    String dataSummary,
    String retentionSummary,
    String trainingSummary,
    String processingSummary,
    Set<String> policyUrls,
    String checkedAt,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfAiProviderDisclosure.copyWith(...)` or call `instanceOfAiProviderDisclosure.copyWith.fieldName(value)` for a single field.
class _$AiProviderDisclosureCWProxyImpl
    implements _$AiProviderDisclosureCWProxy {
  const _$AiProviderDisclosureCWProxyImpl(this._value);

  final AiProviderDisclosure _value;

  @override
  AiProviderDisclosure id(String id) => call(id: id);

  @override
  AiProviderDisclosure providerName(String providerName) =>
      call(providerName: providerName);

  @override
  AiProviderDisclosure modelName(String modelName) =>
      call(modelName: modelName);

  @override
  AiProviderDisclosure mode(AiProviderDisclosureModeEnum mode) =>
      call(mode: mode);

  @override
  AiProviderDisclosure dataSummary(String dataSummary) =>
      call(dataSummary: dataSummary);

  @override
  AiProviderDisclosure retentionSummary(String retentionSummary) =>
      call(retentionSummary: retentionSummary);

  @override
  AiProviderDisclosure trainingSummary(String trainingSummary) =>
      call(trainingSummary: trainingSummary);

  @override
  AiProviderDisclosure processingSummary(String processingSummary) =>
      call(processingSummary: processingSummary);

  @override
  AiProviderDisclosure policyUrls(Set<String> policyUrls) =>
      call(policyUrls: policyUrls);

  @override
  AiProviderDisclosure checkedAt(String checkedAt) =>
      call(checkedAt: checkedAt);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `AiProviderDisclosure(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// AiProviderDisclosure(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  AiProviderDisclosure call({
    Object? id = const $CopyWithPlaceholder(),
    Object? providerName = const $CopyWithPlaceholder(),
    Object? modelName = const $CopyWithPlaceholder(),
    Object? mode = const $CopyWithPlaceholder(),
    Object? dataSummary = const $CopyWithPlaceholder(),
    Object? retentionSummary = const $CopyWithPlaceholder(),
    Object? trainingSummary = const $CopyWithPlaceholder(),
    Object? processingSummary = const $CopyWithPlaceholder(),
    Object? policyUrls = const $CopyWithPlaceholder(),
    Object? checkedAt = const $CopyWithPlaceholder(),
  }) {
    return AiProviderDisclosure(
      id: id == const $CopyWithPlaceholder() || id == null
          ? _value.id
          // ignore: cast_nullable_to_non_nullable
          : id as String,
      providerName:
          providerName == const $CopyWithPlaceholder() || providerName == null
          ? _value.providerName
          // ignore: cast_nullable_to_non_nullable
          : providerName as String,
      modelName: modelName == const $CopyWithPlaceholder() || modelName == null
          ? _value.modelName
          // ignore: cast_nullable_to_non_nullable
          : modelName as String,
      mode: mode == const $CopyWithPlaceholder() || mode == null
          ? _value.mode
          // ignore: cast_nullable_to_non_nullable
          : mode as AiProviderDisclosureModeEnum,
      dataSummary:
          dataSummary == const $CopyWithPlaceholder() || dataSummary == null
          ? _value.dataSummary
          // ignore: cast_nullable_to_non_nullable
          : dataSummary as String,
      retentionSummary:
          retentionSummary == const $CopyWithPlaceholder() ||
              retentionSummary == null
          ? _value.retentionSummary
          // ignore: cast_nullable_to_non_nullable
          : retentionSummary as String,
      trainingSummary:
          trainingSummary == const $CopyWithPlaceholder() ||
              trainingSummary == null
          ? _value.trainingSummary
          // ignore: cast_nullable_to_non_nullable
          : trainingSummary as String,
      processingSummary:
          processingSummary == const $CopyWithPlaceholder() ||
              processingSummary == null
          ? _value.processingSummary
          // ignore: cast_nullable_to_non_nullable
          : processingSummary as String,
      policyUrls:
          policyUrls == const $CopyWithPlaceholder() || policyUrls == null
          ? _value.policyUrls
          // ignore: cast_nullable_to_non_nullable
          : policyUrls as Set<String>,
      checkedAt: checkedAt == const $CopyWithPlaceholder() || checkedAt == null
          ? _value.checkedAt
          // ignore: cast_nullable_to_non_nullable
          : checkedAt as String,
    );
  }
}

extension $AiProviderDisclosureCopyWith on AiProviderDisclosure {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfAiProviderDisclosure.copyWith(...)` or `instanceOfAiProviderDisclosure.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$AiProviderDisclosureCWProxy get copyWith =>
      _$AiProviderDisclosureCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

AiProviderDisclosure _$AiProviderDisclosureFromJson(
  Map<String, dynamic> json,
) => $checkedCreate('AiProviderDisclosure', json, ($checkedConvert) {
  $checkKeys(
    json,
    requiredKeys: const [
      'id',
      'providerName',
      'modelName',
      'mode',
      'dataSummary',
      'retentionSummary',
      'trainingSummary',
      'processingSummary',
      'policyUrls',
      'checkedAt',
    ],
  );
  final val = AiProviderDisclosure(
    id: $checkedConvert('id', (v) => v as String),
    providerName: $checkedConvert('providerName', (v) => v as String),
    modelName: $checkedConvert('modelName', (v) => v as String),
    mode: $checkedConvert(
      'mode',
      (v) => $enumDecode(_$AiProviderDisclosureModeEnumEnumMap, v),
    ),
    dataSummary: $checkedConvert('dataSummary', (v) => v as String),
    retentionSummary: $checkedConvert('retentionSummary', (v) => v as String),
    trainingSummary: $checkedConvert('trainingSummary', (v) => v as String),
    processingSummary: $checkedConvert('processingSummary', (v) => v as String),
    policyUrls: $checkedConvert(
      'policyUrls',
      (v) => (v as List<dynamic>).map((e) => e as String).toSet(),
    ),
    checkedAt: $checkedConvert('checkedAt', (v) => v as String),
  );
  return val;
});

Map<String, dynamic> _$AiProviderDisclosureToJson(
  AiProviderDisclosure instance,
) => <String, dynamic>{
  'id': instance.id,
  'providerName': instance.providerName,
  'modelName': instance.modelName,
  'mode': _$AiProviderDisclosureModeEnumEnumMap[instance.mode]!,
  'dataSummary': instance.dataSummary,
  'retentionSummary': instance.retentionSummary,
  'trainingSummary': instance.trainingSummary,
  'processingSummary': instance.processingSummary,
  'policyUrls': instance.policyUrls.toList(),
  'checkedAt': instance.checkedAt,
};

const _$AiProviderDisclosureModeEnumEnumMap = {
  AiProviderDisclosureModeEnum.sessionBridge: 'session_bridge',
  AiProviderDisclosureModeEnum.hostedApi: 'hosted_api',
  AiProviderDisclosureModeEnum.selfHosted: 'self_hosted',
};
