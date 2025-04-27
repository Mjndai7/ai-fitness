'use client'

import { Link } from '@inertiajs/react'
import { useState } from 'react'
import type { Allergy } from '../plans/types'
import AuthLayout from '~/layouts/auth'
import { PlusCircle, Search, AlertCircle, Edit2, Info } from 'lucide-react'
import { Button } from '~/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '~/components/ui/card'
import { Input } from '~/components/ui/input'
import { Badge } from '~/components/ui/badge'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '~/components/ui/tooltip'

interface Props {
  allergies: {
    data: Allergy[]
    meta: any
  }
}

export default function Index({ allergies }: Props) {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredAllergies = allergies.data.filter((allergy) =>
    allergy.foodAllergiesIntolerances.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <AuthLayout>
      <div className="max-w-4xl mx-auto p-6">
        <Card className="border-none shadow-sm">
          <CardHeader className="pb-4">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <CardTitle className="text-2xl font-bold flex items-center gap-2">
                  Allergies & Intolerances
                </CardTitle>
                <CardDescription className="mt-1">
                  Manage your food allergies and intolerances to ensure your meal plans are safe for
                  you.
                </CardDescription>
              </div>
              <a href="/allergies/create">
                <Button className="bg-amber-500 hover:bg-green-600 text-white self-start md:self-center">
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add New Allergy
                </Button>
              </a>
            </div>
          </CardHeader>

          <CardContent>
            {allergies.data.length > 0 && (
              <div className="relative mb-6">
                <Input
                  placeholder="Search allergies..."
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            )}

            {allergies.data.length === 0 ? (
              <div className="text-center py-12 px-4">
                <div className="bg-gray-100 inline-flex rounded-full p-4 mb-4">
                  <AlertCircle className="h-8 w-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No allergies saved yet</h3>
                <p className="text-gray-500 max-w-md mx-auto mb-6">
                  You haven't added any food allergies or intolerances to your profile. Adding them
                  helps us customize your meal plans to be safe for you.
                </p>
                <Button asChild className="bg-green-500 hover:bg-green-600 text-white">
                  <Link href="/allergies/create">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add Your First Allergy
                  </Link>
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredAllergies.length === 0 ? (
                  <p className="text-center py-6 text-gray-500">No allergies match your search.</p>
                ) : (
                  filteredAllergies.map((allergy) => (
                    <Card
                      key={allergy.id}
                      className="overflow-hidden transition-all hover:shadow-md"
                    >
                      <div className="flex items-center justify-between p-4">
                        <div className="flex items-center gap-3">
                          <div className="bg-orange-100 p-2 rounded-full">
                            <AlertCircle className="h-5 w-5 text-orange-500" />
                          </div>
                          <div>
                            <h3 className="font-medium text-[16px]">
                              {allergy.foodAllergiesIntolerances}
                            </h3>
                            <TooltipProvider>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <Badge
                                    variant="outline"
                                    className="font-normal text-gray-700 text-xs mt-1 cursor-help"
                                  >
                                    Excluded from meal plans
                                  </Badge>
                                </TooltipTrigger>
                                <TooltipContent>
                                  <p className="text-xs max-w-xs">
                                    This ingredient will be automatically excluded from your meal
                                    plans and recommendations.
                                  </p>
                                </TooltipContent>
                              </Tooltip>
                            </TooltipProvider>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          asChild
                          className="text-blue-600 hover:text-blue-800 hover:bg-blue-50"
                        >
                          <Link href={`/allergies/${allergy.foodAllergiesIntolerances}/edit`}>
                            <Edit2 className="h-4 w-4 mr-1" />
                            Edit
                          </Link>
                        </Button>
                      </div>
                    </Card>
                  ))
                )}
              </div>
            )}
          </CardContent>

          {allergies.data.length > 0 && (
            <CardFooter className="bg-gray-50 border-t px-6 py-4">
              <p className="text-sm text-gray-600">
                <Info className="inline h-4 w-4 mr-1 relative -top-[1px]" />
                Your allergies are automatically considered when generating meal plans.
              </p>
            </CardFooter>
          )}
        </Card>
      </div>
    </AuthLayout>
  )
}
