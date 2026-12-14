<?php

namespace NazirAhmad\UniversalLookup\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rule;
use NazirAhmad\UniversalLookup\Models\LookupGroup;
use NazirAhmad\UniversalLookup\Models\LookupValue;

class LookupController extends Controller
{
    /**
     * نمایش تمام گروه‌های لوکاپ
     */
    public function indexGroups(): JsonResponse
    {
        $groups = LookupGroup::query()
            ->with('translations')
            ->withCount('values')
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $groups,
        ]);
    }

    /**
     * ایجاد گروه جدید همراه با ترجمه‌ها
     */
    public function storeGroup(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'code' => [
                'required',
                'string',
                'max:100',
                'regex:/^[a-zA-Z0-9_-]+$/',
                'unique:lookup_groups,code',
            ],
            'is_active' => ['sometimes', 'boolean'],
            'sort_order' => ['sometimes', 'integer', 'min:0'],

            'translations' => ['required', 'array', 'min:1'],
            'translations.*.locale' => [
                'required',
                'string',
                'max:12',
                'distinct',
            ],
            'translations.*.name' => [
                'required',
                'string',
                'max:150',
            ],
            'translations.*.description' => [
                'nullable',
                'string',
            ],
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'اطلاعات واردشده معتبر نیست.',
                'errors' => $validator->errors(),
            ], 422);
        }

        $group = DB::transaction(function () use ($request) {
            $group = LookupGroup::create([
                'code' => $request->code,
                'is_system' => false,
                'is_active' => $request->boolean('is_active', true),
                'sort_order' => $request->input('sort_order', 0),
            ]);

            foreach ($request->translations as $translation) {
                $group->translations()->create([
                    'locale' => $translation['locale'],
                    'name' => $translation['name'],
                    'description' => $translation['description'] ?? null,
                ]);
            }

            return $group->load('translations');
        });

        return response()->json([
            'success' => true,
            'message' => 'گروه با موفقیت ایجاد شد.',
            'data' => $group,
        ], 201);
    }

    /**
     * ویرایش گروه و ترجمه‌های آن
     */
    public function updateGroup(
        Request $request,
        string $groupCode
    ): JsonResponse {
        $group = LookupGroup::where('code', $groupCode)->first();

        if (!$group) {
            return response()->json([
                'success' => false,
                'message' => 'گروه موردنظر پیدا نشد.',
            ], 404);
        }

        if ($group->is_system) {
            return response()->json([
                'success' => false,
                'message' => 'گروه سیستمی قابل ویرایش نیست.',
            ], 403);
        }

        $validator = Validator::make($request->all(), [
            'is_active' => ['sometimes', 'boolean'],
            'sort_order' => ['sometimes', 'integer', 'min:0'],

            'translations' => ['sometimes', 'array', 'min:1'],
            'translations.*.locale' => [
                'required',
                'string',
                'max:12',
                'distinct',
            ],
            'translations.*.name' => [
                'required',
                'string',
                'max:150',
            ],
            'translations.*.description' => [
                'nullable',
                'string',
            ],
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors(),
            ], 422);
        }

        DB::transaction(function () use ($request, $group) {
            $group->update($request->only([
                'is_active',
                'sort_order',
            ]));

            if ($request->has('translations')) {
                foreach ($request->translations as $translation) {
                    $group->translations()->updateOrCreate(
                        ['locale' => $translation['locale']],
                        [
                            'name' => $translation['name'],
                            'description' => $translation['description'] ?? null,
                        ]
                    );
                }
            }
        });

        return response()->json([
            'success' => true,
            'message' => 'گروه با موفقیت ویرایش شد.',
            'data' => $group->fresh()->load('translations'),
        ]);
    }

    /**
     * دریافت مقادیر یک گروه
     */
    public function indexValues(string $groupCode): JsonResponse
    {
        $group = LookupGroup::where('code', $groupCode)
            ->where('is_active', true)
            ->first();

        if (!$group) {
            return response()->json([
                'success' => false,
                'message' => 'گروه موردنظر پیدا نشد.',
            ], 404);
        }

        $values = LookupValue::query()
            ->where('group_id', $group->id)
            ->with(['translations', 'parent.translations'])
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get();

        return response()->json([
            'success' => true,
            'group' => $group->load('translations'),
            'data' => $values,
        ]);
    }

    /**
     * افزودن مقدار جدید به گروه
     */
    public function storeValue(
        Request $request,
        string $groupCode
    ): JsonResponse {
        $group = LookupGroup::where('code', $groupCode)->first();

        if (!$group) {
            return response()->json([
                'success' => false,
                'message' => 'گروه موردنظر پیدا نشد.',
            ], 404);
        }

        $validator = Validator::make($request->all(), [
            'code' => [
                'required',
                'string',
                'max:100',
                'regex:/^[a-zA-Z0-9_-]+$/',
                Rule::unique('lookup_values', 'code')
                    ->where('group_id', $group->id),
            ],

            'parent_id' => [
                'nullable',
                'integer',
                Rule::exists('lookup_values', 'id')
                    ->where('group_id', $group->id),
            ],

            'metadata' => ['nullable', 'array'],
            'is_active' => ['sometimes', 'boolean'],
            'sort_order' => ['sometimes', 'integer', 'min:0'],

            'translations' => ['required', 'array', 'min:1'],
            'translations.*.locale' => [
                'required',
                'string',
                'max:12',
                'distinct',
            ],
            'translations.*.name' => [
                'required',
                'string',
                'max:150',
            ],
            'translations.*.description' => [
                'nullable',
                'string',
            ],
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'اطلاعات واردشده معتبر نیست.',
                'errors' => $validator->errors(),
            ], 422);
        }

        $value = DB::transaction(function () use ($request, $group) {
            $value = LookupValue::create([
                'group_id' => $group->id,
                'parent_id' => $request->input('parent_id'),
                'code' => $request->code,
                'metadata' => $request->input('metadata'),
                'is_system' => false,
                'is_active' => $request->boolean('is_active', true),
                'sort_order' => $request->input('sort_order', 0),
            ]);

            foreach ($request->translations as $translation) {
                $value->translations()->create([
                    'locale' => $translation['locale'],
                    'name' => $translation['name'],
                    'description' => $translation['description'] ?? null,
                ]);
            }

            return $value->load('translations');
        });

        return response()->json([
            'success' => true,
            'message' => 'مقدار با موفقیت ثبت شد.',
            'data' => $value,
        ], 201);
    }

    /**
     * ویرایش مقدار
     */
    public function updateValue(
        Request $request,
        int $id
    ): JsonResponse {
        $value = LookupValue::find($id);

        if (!$value) {
            return response()->json([
                'success' => false,
                'message' => 'مقدار موردنظر پیدا نشد.',
            ], 404);
        }

        if ($value->is_system) {
            return response()->json([
                'success' => false,
                'message' => 'مقدار سیستمی قابل ویرایش نیست.',
            ], 403);
        }

        $validator = Validator::make($request->all(), [
            'parent_id' => [
                'sometimes',
                'nullable',
                'integer',
                Rule::exists('lookup_values', 'id')
                    ->where('group_id', $value->group_id),
            ],

            'metadata' => ['sometimes', 'nullable', 'array'],
            'is_active' => ['sometimes', 'boolean'],
            'sort_order' => ['sometimes', 'integer', 'min:0'],

            'translations' => ['sometimes', 'array', 'min:1'],
            'translations.*.locale' => [
                'required',
                'string',
                'max:12',
                'distinct',
            ],
            'translations.*.name' => [
                'required',
                'string',
                'max:150',
            ],
            'translations.*.description' => [
                'nullable',
                'string',
            ],
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors(),
            ], 422);
        }

        if ($request->input('parent_id') == $value->id) {
            return response()->json([
                'success' => false,
                'message' => 'یک مقدار نمی‌تواند والد خودش باشد.',
            ], 422);
        }

        DB::transaction(function () use ($request, $value) {
            $value->update($request->only([
                'parent_id',
                'metadata',
                'is_active',
                'sort_order',
            ]));

            if ($request->has('translations')) {
                foreach ($request->translations as $translation) {
                    $value->translations()->updateOrCreate(
                        ['locale' => $translation['locale']],
                        [
                            'name' => $translation['name'],
                            'description' => $translation['description'] ?? null,
                        ]
                    );
                }
            }
        });

        return response()->json([
            'success' => true,
            'message' => 'مقدار با موفقیت ویرایش شد.',
            'data' => $value->fresh()->load('translations'),
        ]);
    }

    /**
     * غیرفعال‌کردن مقدار، بدون حذف فیزیکی
     */
    public function destroyValue(int $id): JsonResponse
    {
        $value = LookupValue::find($id);

        if (!$value) {
            return response()->json([
                'success' => false,
                'message' => 'مقدار موردنظر پیدا نشد.',
            ], 404);
        }

        if ($value->is_system) {
            return response()->json([
                'success' => false,
                'message' => 'مقدار سیستمی قابل حذف نیست.',
            ], 403);
        }

        $value->update([
            'is_active' => false,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'مقدار با موفقیت غیرفعال شد.',
        ]);
    }
}
