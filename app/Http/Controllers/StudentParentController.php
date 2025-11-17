<?php

namespace App\Http\Controllers;

use App\Http\Resources\StudentParentResource;
use App\Models\StudentParent;
use App\Http\Requests\StoreStudentParentRequest;
use App\Http\Requests\UpdateStudentParentRequest;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Pagination\Paginator;
use Illuminate\Support\Facades\Hash;

class StudentParentController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): AnonymousResourceCollection
    {
        return StudentParentResource::collection(StudentParent::paginate(15));
        // return response()->json(StudentParent::all());
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreStudentParentRequest $request)
    {
        $formFields = $request->validated();
         // Hash password before storing
        // $formFields['password'] = Hash::make($formFields['password']); // hashed in the model no need for this line anymore .

        $formFields['last_login_date'] = new \DateTime();
        // we save the data to the database
         
        $parent =  StudentParent::create($formFields);

        return new StudentParentResource($parent);
        
    }

    

    /**
     * Display the specified resource.
     */
    public function show(StudentParent $studentParent)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateStudentParentRequest $request, StudentParent $studentParent)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(StudentParent $parent)
    {
        $parent->delete();

        return new StudentParentResource($parent);
    }
}
